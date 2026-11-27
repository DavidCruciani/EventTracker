"""Run the laptop side of EventTracker's SSH-forwarded conference lookup."""
import json
import time
import os
from threading import BoundedSemaphore

from cryptography.fernet import Fernet, InvalidToken
from flask import Flask, Response, request

from app.tracker.cli_research import CLI_PROVIDERS, collect_cli_research, collect_event_research, event_search_request
from app.tracker.conference_research import ResearchError


def create_worker(token):
    if not token:
        raise ValueError("Set RESEARCH_WORKER_TOKEN before starting the laptop worker.")
    worker = Flask(__name__, static_folder=None)
    worker.config["MAX_CONTENT_LENGTH"] = 96 * 1024
    slot = BoundedSemaphore(1)
    try:
        cipher = Fernet(token)
    except ValueError as error:
        raise ValueError("Copy RESEARCH_WORKER_TOKEN from your EventTracker account pairing details.") from error
    recent_requests = {}

    @worker.post("/research")
    def research():
        try:
            data = json.loads(cipher.decrypt(request.get_data(), ttl=60))
        except (InvalidToken, ValueError):
            return {"error": "Invalid worker pairing."}, 401
        if not isinstance(data, dict) or not isinstance(data.get("request_id"), str):
            return {"error": "Expected a research request."}, 400
        request_id = data["request_id"]

        def reply(payload, status):
            payload["request_id"] = request_id
            sealed = cipher.encrypt(json.dumps(payload).encode())
            return Response(sealed, status=status, mimetype="application/octet-stream")

        query = data.get("query")
        provider = data.get("provider")
        use_qwen = data.get("use_qwen")
        if not isinstance(provider, str) or provider not in CLI_PROVIDERS or not isinstance(use_qwen, bool):
            return {"error": "Invalid research provider or extraction mode."}, 400
        event_search = None
        if "event_search" in data:
            entry = data["event_search"]
            if use_qwen or not isinstance(entry, dict):
                return {"error": "Invalid event import request."}, 400
            try:
                event_search = event_search_request(entry.get("urls"), entry.get("focus"), after=entry.get("after"))
            except ResearchError as error:
                return {"error": str(error)}, error.status_code
        elif not isinstance(query, str) or not 2 <= len(query.strip()) <= 2048:
            return {"error": "Enter a conference name or question."}, 400
        if not slot.acquire(blocking=False):
            return reply({"error": "Your laptop is processing another lookup. Try again shortly."}, 429)
        try:
            now = time.monotonic()
            for old_id in [key for key, expiry in recent_requests.items() if expiry <= now]:
                del recent_requests[old_id]
            if request_id in recent_requests:
                return reply({"error": "This lookup was already received."}, 429)
            recent_requests[request_id] = now + 120
            if event_search is not None:
                answer = collect_event_research(event_search, provider)
            else:
                answer = collect_cli_research(query.strip(), provider, use_qwen)
            return reply({"answer": answer}, 200)
        except ResearchError as error:
            return reply({"error": str(error)}, error.status_code)
        finally:
            slot.release()

    return worker


if __name__ == "__main__":
    try:
        app = create_worker(os.environ.get("RESEARCH_WORKER_TOKEN"))
    except ValueError as error:
        raise SystemExit(str(error)) from error
    app.run(host="127.0.0.1", port=7010, debug=False, use_reloader=False)
