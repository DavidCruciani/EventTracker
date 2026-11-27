import json
import re
from subprocess import TimeoutExpired
from unittest.mock import Mock, patch

from cachelib import SimpleCache
from cryptography.fernet import Fernet
from flask import Flask
from flask_login import LoginManager
from flask_session import Session
from flask_wtf.csrf import CSRFProtect, generate_csrf
import pytest

from app import db
from app.account.account import account_blueprint
from app.db_class.db import Event, ResearchWorker, User
from app.tracker import conference_research as research
from app.tracker.tracker import tracker_blueprint


@pytest.fixture
def lookup_client():
    app = Flask("app")
    app.config.update(TESTING=True, SECRET_KEY="test", OLLAMA_API_KEY="test-web-key",
                      OLLAMA_MODEL="test-model", OLLAMA_BASE_URL="http://localhost:11434",
                      SESSION_TYPE="cachelib", SESSION_CACHELIB=SimpleCache())
    app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite://"
    db.init_app(app)
    Session(app)
    with app.app_context():
        db.create_all()
        db.session.add_all([User(id=1), User(id=2)])
        db.session.commit()
    CSRFProtect(app)
    login = LoginManager(app)
    app.register_blueprint(tracker_blueprint)
    app.register_blueprint(account_blueprint, url_prefix="/account")
    login.user_loader(lambda uid: db.session.get(User, int(uid)))
    app.add_url_rule("/test-token", view_func=generate_csrf)
    return app.test_client()


def signed_in(client, user_id=1):
    with client.session_transaction() as session:
        session["_user_id"] = str(user_id)
        session["_fresh"] = True
    return {"X-CSRFToken": client.get("/test-token").get_data(as_text=True)}


def reply(payload):
    return Mock(ok=True, is_redirect=False, json=lambda: payload)


def test_lookup_requires_session_csrf_and_valid_query(lookup_client):
    endpoint = "/events/research"
    headers = {"X-CSRFToken": lookup_client.get("/test-token").get_data(as_text=True)}
    assert lookup_client.post(endpoint, headers=headers).status_code == 401
    headers = signed_in(lookup_client)
    assert lookup_client.post(endpoint, data={"query": "Summit"}).status_code == 400
    assert lookup_client.post(endpoint, headers=headers, data={"query": " "}).status_code == 400


def test_lookup_fetches_pages_and_returns_only_sourced_fields(lookup_client):
    url = "https://example.org/summit"
    quote = "The summit takes place in Lyon on 12 June 2027."
    base = {"source": 1, "quote": quote}
    facts = [
        dict(base, field="city", value="Lyon"),
        dict(base, field="start_date", value="2027-06-12"),
        dict(base, field="end_date", value="2027-13-32"),
        dict(base, field="cfp_deadline", value="2027-02-01", quote="Invented quote"),
        dict(base, field="cfp_url", value="javascript:alert(1)"),
        dict(base, field="country", value="France", source=0),
    ]
    with patch.object(research, "next_step", side_effect=[
        {"action": "search", "target": "Summit 2027"}, {"action": "read", "target": url},
        {"action": "finish", "target": ""},
    ]), patch.object(research.requests, "post", side_effect=[
        reply({"results": [{"url": url, "content": "Summit 2027"}]}),
        reply({"content": quote}),
        reply({"message": {"content": json.dumps({"facts": facts})}}),
    ]) as post:
        response = lookup_client.post("/events/research", headers=signed_in(lookup_client),
                                      data={"query": "Summit 2027"})
    assert response.status_code == 200
    suggestions = response.json["suggestions"]
    assert [(row["field"], row["value"]) for row in suggestions] == [("city", "Lyon"), ("start_date", "2027-06-12")]
    assert all(row["url"] == url and row["quote"] == quote for row in suggestions)
    search, fetch, chat = post.call_args_list
    assert search.args == ("https://ollama.com/api/web_search",)
    assert fetch.args == ("https://ollama.com/api/web_fetch",)
    assert search.kwargs["headers"] == fetch.kwargs["headers"] == {"Authorization": "Bearer test-web-key"}
    assert fetch.kwargs["json"]["url"] == url
    assert chat.args[0] == "http://localhost:11434/api/chat"
    assert chat.kwargs["headers"] is None


@pytest.mark.parametrize("query", ["FOSDEM 2027", "https://fosdem.org/2027/"])
def test_missing_key_skips_all_network_calls(lookup_client, query):
    lookup_client.application.config["OLLAMA_API_KEY"] = ""
    with patch.object(research.requests, "post") as post:
        response = lookup_client.post("/events/research", headers=signed_in(lookup_client), data={"query": query})
    assert response.status_code == 503
    assert "OLLAMA_API_KEY" in response.json["error"]
    post.assert_not_called()


def test_empty_search_skips_extraction(lookup_client):
    with patch.object(research, "next_step", side_effect=[
        {"action": "search", "target": "Summit"}, {"action": "finish", "target": ""},
    ]), patch.object(research.requests, "post", return_value=reply({"results": []})) as post:
        result = lookup_client.post("/events/research", headers=signed_in(lookup_client), data={"query": "Summit"})
    assert result.json == {"suggestions": []}
    assert [call.args[0] for call in post.call_args_list] == ["https://ollama.com/api/web_search"]


@pytest.mark.parametrize(("problem", "message"), [
    (research.requests.Timeout(), "timed out"),
    (Mock(ok=False, status_code=401), "rejected the web API key"),
    (Mock(ok=False, status_code=429), "request limit"),
])
def test_search_reports_provider_error(lookup_client, problem, message):
    with patch.object(research, "next_step", return_value={"action": "search", "target": "Summit"}), \
         patch.object(research.requests, "post", side_effect=[problem]) as post:
        result = lookup_client.post("/events/research", headers=signed_in(lookup_client), data={"query": "Summit"})
    assert result.status_code == 502
    assert message in result.json["error"]
    assert post.call_count == 1


@pytest.mark.parametrize("query", ["Summit 2027", "https://example.org/summit"])
def test_web_payment_required_reaches_event_form(lookup_client, query):
    with patch.object(research, "next_step", return_value={"action": "search", "target": "Summit"}), \
         patch.object(research.requests, "post", return_value=Mock(ok=False, status_code=402)) as post:
        response = lookup_client.post("/events/research", headers=signed_in(lookup_client), data={"query": query})
    assert response.status_code == 402
    assert "usage credits or a subscription" in response.json["error"]
    assert post.call_count == 1


def test_follow_up_url_uses_ollama_fetch(lookup_client):
    url = "https://example.org/summit"
    venue = url + "/venue"
    steps = [
        {"action": "search", "target": "Summit 2027"},
        {"action": "read", "target": url},
        {"action": "read", "target": venue},
        {"action": "finish", "target": ""},
    ]
    with patch.object(research, "next_step", side_effect=steps), patch.object(research.requests, "post", side_effect=[
        reply({"results": [{"url": url, "content": "Summit 2027"}]}),
        reply({"content": "Summit 2027", "links": [venue]}),
        reply({"content": "The conference takes place in Lyon."}),
    ]) as post:
        sources = research.find_sources("Where is Summit 2027?", "test-web-key")
    assert venue in sources[0]["text"]
    assert sources[1]["url"] == venue
    assert post.call_args.args == ("https://ollama.com/api/web_fetch",)
    assert post.call_args.kwargs["json"] == {"url": venue}


def test_conference_url_can_lead_to_official_cfp():
    url = "https://example.org/summit"
    cfp = url + "/call"
    steps = [{"action": "read", "target": cfp}, {"action": "finish", "target": ""}]
    with patch.object(research, "next_step", side_effect=steps), patch.object(research.requests, "post", side_effect=[
        reply({"content": "Conference dates", "links": [cfp]}),
        reply({"content": "Proposals close April 12 at 23:59 UTC."}),
    ]) as post:
        sources = research.find_sources(url, "test-web-key")
    assert sources[1]["url"] == cfp
    assert all(call.args == ("https://ollama.com/api/web_fetch",) for call in post.call_args_list)
    assert all(call.kwargs["headers"] == {"Authorization": "Bearer test-web-key"} for call in post.call_args_list)


def test_reviewable_cfp_limit_and_date_must_be_sourced():
    url = "https://example.org/2027/cfp"
    deadline = "Talk proposals close April 12 at 23:59 UTC."
    limit = "Submit up to two proposals per speaker."
    sources = [{"url": url, "text": deadline + " " + limit}]
    fact = {"field": "cfp_deadline", "source": 1, "value": "2027-04-12", "quote": deadline}
    restriction = {"field": "cfp_limit", "source": 1, "value": limit, "quote": limit}
    rows = research.validate_facts({"facts": [fact, restriction]}, sources)
    assert [(r["value"], r["quote"]) for r in rows] == [(fact["value"], deadline), (limit, limit)]
    assert research.validate_facts({"facts": [dict(fact, value="2027-04-10")]}, sources) == []


def test_conflicting_cfp_dates_have_no_single_form_suggestion():
    facts, sources = [], []
    for index, day in enumerate([12, 18], 1):
        quote = f"Track {index} proposals close April {day}."
        sources.append({"url": f"https://example.org/track/{index}", "text": quote})
        facts.append({"field": "cfp_deadline", "source": index, "value": f"2027-04-{day}", "quote": quote})
    assert research.validate_facts({"facts": facts}, sources) == []


@pytest.mark.parametrize("provider", ["codex", "claude"])
@pytest.mark.parametrize("hybrid", [False, True])
def test_cli_modes_research_and_extract_without_ollama_web_key(lookup_client, provider, hybrid):
    from app.tracker import cli_research
    import subprocess

    url = "https://example.org/summit"
    quote = "Meet us in Lyon."
    facts = [{"field": "city", "value": "Lyon", "source": 1, "quote": quote}]
    payload = {"sources": [{"url": url, "text": quote}]}
    if not hybrid:
        payload["facts"] = facts
    if provider == "codex":
        events = [
            {"type": "item.completed", "item": {"type": "web_search"}},
            {"type": "item.completed", "item": {"type": "agent_message", "text": json.dumps(payload)}},
        ]
    else:
        events = [
            {"type": "assistant", "message": {"content": [{"type": "tool_use", "name": "WebSearch"}]}},
            {"type": "result", "structured_output": payload},
        ]
    result = subprocess.CompletedProcess([], 0, stdout="\n".join(json.dumps(event) for event in events))
    lookup_client.application.config["OLLAMA_API_KEY"] = ""
    mode = provider + ("-qwen" if hybrid else "")
    with patch.object(cli_research.subprocess, "run", return_value=result) as run, \
         patch.object(research, "local_chat", return_value={"facts": facts}) as qwen, \
         patch.object(research, "ollama_web") as ollama_web:
        response = lookup_client.post("/events/research", headers=signed_in(lookup_client),
                                      data={"query": "Summit 2027", "mode": mode})
    assert response.status_code == 200
    assert response.json["suggestions"] == [{"field": "city", "value": "Lyon", "url": url, "quote": quote}]
    assert run.call_args.args[0][0] == provider
    assert "Summit 2027" in run.call_args.kwargs["input"]
    assert qwen.call_count == int(hybrid)
    ollama_web.assert_not_called()


def test_missing_cli_and_invalid_mode(lookup_client):
    headers = signed_in(lookup_client)
    with patch("app.tracker.cli_research.subprocess.run", side_effect=FileNotFoundError) as run:
        for mode, expected in [("invalid", 400), ("claude", 503)]:
            response = lookup_client.post("/events/research", headers=headers, data={"query": "Summit", "mode": mode})
            assert response.status_code == expected
    run.assert_called_once()


def test_cli_answer_without_web_tool_activity_is_rejected(lookup_client):
    content = json.dumps({"sources": [], "facts": []})
    output = json.dumps({"type": "item.completed", "item": {"type": "agent_message", "text": content}})
    with patch("app.tracker.cli_research.subprocess.run", return_value=Mock(returncode=0, stdout=output)):
        result = lookup_client.post("/events/research", headers=signed_in(lookup_client),
                                    data={"query": "Summit 2027", "mode": "codex"})
    assert result.status_code == 502
    assert "did not use web research" in result.json["error"]


@pytest.mark.parametrize(("provider", "hybrid"), [("codex", False), ("claude", True)])
def test_lookup_dispatches_to_laptop_worker(lookup_client, provider, hybrid):
    from app.tracker import cli_research
    from research_worker import create_worker

    token = Fernet.generate_key().decode()
    query = "Find Summit 2027"
    worker = create_worker(token).test_client()
    with lookup_client.application.app_context():
        db.session.add(ResearchWorker(user_id=1, port=21000, token=token))
        db.session.commit()
    url = "https://example.org/cfp"
    quote = "Submit up to two proposals."
    facts = [{"field": "cfp_limit", "value": quote, "source": 1, "quote": quote}]
    answer = {"sources": [{"url": url, "text": quote}]}
    if not hybrid:
        answer["facts"] = facts

    def forward(session, address, *, headers, data, timeout, allow_redirects):
        assert address == "http://127.0.0.1:21000/research"
        assert session.trust_env is False and allow_redirects is False
        assert token.encode() not in data and query.encode() not in data
        response = worker.post("/research", headers=headers, data=data)
        return Mock(status_code=response.status_code, content=response.data)

    with patch.object(cli_research.requests.Session, "post", forward), \
         patch("research_worker.collect_cli_research", return_value=answer) as laptop, \
         patch.object(cli_research, "collect_cli_research") as server, \
         patch.object(research, "local_chat", return_value={"facts": facts}) as qwen:
        response = lookup_client.post("/events/research", headers=signed_in(lookup_client),
                                      data={"query": query, "mode": provider + ("-qwen" if hybrid else "")})
    assert response.status_code == 200
    assert response.json["suggestions"] == [{"field": "cfp_limit", "value": quote, "url": url, "quote": quote}]
    laptop.assert_called_once_with(query, provider, hybrid)
    server.assert_not_called()
    assert qwen.call_count == int(hybrid)


def test_worker_rejects_unauthorized_and_invalid_requests():
    from research_worker import create_worker

    with pytest.raises(ValueError, match="RESEARCH_WORKER_TOKEN"):
        create_worker("")
    token = Fernet.generate_key()
    worker = create_worker(token).test_client()
    data = {"query": "Summit", "provider": "claude", "use_qwen": True, "request_id": "sample"}

    def send(key, payload):
        return worker.post("/research", data=Fernet(key).encrypt(json.dumps(payload).encode()))

    with patch("research_worker.collect_cli_research") as laptop:
        assert send(Fernet.generate_key(), data).status_code == 401
        assert send(token, dict(data, provider="other")).status_code == 400
        assert send(token, dict(data, use_qwen="false")).status_code == 400
        laptop.assert_not_called()


@pytest.mark.parametrize(("problem", "message"), [
    (research.requests.ConnectionError(), "reverse SSH tunnel"),
    (Mock(status_code=401), "pairing"),
])
def test_unavailable_worker_reports_problem_to_event_form(lookup_client, problem, message):
    with lookup_client.application.app_context():
        db.session.add(ResearchWorker(user_id=1, port=21000, token=Fernet.generate_key().decode()))
        db.session.commit()
    with patch.object(research.requests.Session, "post", side_effect=[problem]), \
         patch("app.tracker.cli_research.collect_cli_research") as server:
        result = lookup_client.post("/events/research", headers=signed_in(lookup_client),
                                    data={"query": "Summit", "mode": "codex"})
    assert result.status_code == 503
    assert message in result.json["error"]
    server.assert_not_called()


def test_pairings_are_owned_by_the_signed_in_account(lookup_client):
    app = lookup_client.application
    other = app.test_client()
    first_headers = signed_in(lookup_client)
    second_headers = signed_in(other, 2)
    endpoint = "/account/research-worker"
    assert lookup_client.post(endpoint, data={"action": "pair"}).status_code == 400
    for client, headers in [(lookup_client, first_headers), (other, second_headers)]:
        assert client.post(endpoint, headers=headers, data={"action": "pair", "user_id": "1"}).status_code == 302
    with app.app_context():
        first = db.session.get(ResearchWorker, 1)
        second = db.session.get(ResearchWorker, 2)
        first_port, first_token = first.port, first.token
        second_port, second_token = second.port, second.token
    assert first_port != second_port and first_token != second_token

    params = {"query": "Summit", "mode": "claude", "user_id": 1, "worker_port": first_port}
    with patch("app.tracker.cli_research.request_laptop_research", return_value={"sources": []}) as dispatch:
        assert other.post("/events/research", headers=second_headers, data=params).status_code == 200
        dispatch.assert_called_once_with("Summit", "claude", False, second_port, second_token)
    other.post(endpoint, headers=second_headers, data={"action": "replace", "user_id": 1})
    with app.app_context():
        assert db.session.get(ResearchWorker, 2).token != second_token
    other.post(endpoint, headers=second_headers, data={"action": "disconnect", "user_id": 1})
    with app.app_context():
        assert db.session.get(ResearchWorker, 2) is None
        assert db.session.get(ResearchWorker, 1).token == first_token
    app.config.update(RESEARCH_WORKER_PORT=first_port, RESEARCH_WORKER_TOKEN=first_token)
    with patch("app.tracker.cli_research.collect_cli_research", return_value={"sources": []}) as server:
        assert other.post("/events/research", headers=second_headers, data=params).status_code == 200
        server.assert_called_once_with("Summit", "claude", False)


def event_batch_answer():
    events = []
    for year, city in [(2026, "Lyon"), (2027, "Paris")]:
        site = f"https://example.org/{year}"
        cfp = f"https://cfp.example.net/{year}"
        details = f"Summit in {city} on {year}-06-12."
        deadline = "Proposals close April 12 at 23:59 UTC."
        events.append({
            "sources": [{"url": site, "text": details}, {"url": cfp, "text": deadline}],
            "facts": [
                {"field": "name", "value": "Summit", "source": 1, "quote": details},
                {"field": "city", "value": city, "source": 1, "quote": details},
                {"field": "start_date", "value": f"{year}-06-12", "source": 1, "quote": details},
                {"field": "end_date", "value": f"{year}-06-11", "source": 1, "quote": details},
                {"field": "website", "value": site, "source": 1, "quote": site},
                {"field": "cfp_url", "value": cfp, "source": 2, "quote": cfp},
                {"field": "cfp_deadline", "value": f"{year}-04-12", "source": 2, "quote": deadline},
                {"field": "country", "value": "France", "source": 3, "quote": "France"},
            ],
        })
    return {"events": events + [{"sources": [], "facts": []}], "more_available": True}


@pytest.mark.parametrize("provider", ["codex", "claude"])
def test_batch_research_renders_unchecked_events_and_imports_only_selected_editions(lookup_client, provider):
    headers = signed_in(lookup_client)
    assert 'href="/events/import"' in lookup_client.get("/events").get_data(as_text=True)
    if provider == "codex":
        response_events = [
            {"type": "item.completed", "item": {"type": "web_search"}},
            {"type": "item.completed", "item": {"type": "agent_message", "text": json.dumps(event_batch_answer())}},
        ]
    else:
        response_events = [
            {"type": "assistant", "message": {"content": [{"type": "tool_use", "name": "WebFetch"}]}},
            {"type": "result", "structured_output": event_batch_answer()},
        ]
    result = Mock(returncode=0, stdout="\n".join(json.dumps(event) for event in response_events))
    urls = "https://github.com/example/events\nhttps://example.net/calendar"
    with patch("app.tracker.cli_research.subprocess.run", return_value=result) as run:
        response = lookup_client.post("/events/import", headers=headers,
                                      data={"urls": urls, "focus": "Summits", "provider": provider})
    assert response.status_code == 200
    assert all(call.args[0][0] == provider for call in run.call_args_list)
    searches = [json.loads(call.kwargs["input"].splitlines()[-1]) for call in run.call_args_list]
    assert sorted(request["urls"][0] for request in searches) == sorted(urls.splitlines())
    assert all(len(request["urls"]) == 1 and request["focus"] == "Summits" for request in searches)
    page = response.get_data(as_text=True)
    assert f'<option value="{provider}" selected>' in page
    assert f"Research by {provider.capitalize()}" in page
    choices = re.findall(r'<input[^>]+type="checkbox" name="event"[^>]+>', page)
    assert len(choices) == 2 and all("checked" not in choice for choice in choices)
    first, second = [re.search(r'value="([^"]+)"', choice)[1] for choice in choices]
    assert "Proposals close April 12 at 23:59 UTC." in page
    assert 'href="https://cfp.example.net/2027"' in page
    assert "Find more events" in page
    assert "Select all found events" in page
    assert "2027-06-11" not in page
    review = re.search(r'name="review" value="([^"]+)"', page)[1]
    with lookup_client.application.app_context():
        assert Event.query.count() == 0

    endpoint = "/events/import/save"
    assert lookup_client.post(endpoint, headers=headers, data={"review": review}).status_code == 400
    assert lookup_client.post(endpoint, headers=headers, data={"review": review, "event": "2"}).status_code == 400
    assert lookup_client.post(endpoint, data={"review": review, "event": second}).status_code == 400
    other = lookup_client.application.test_client()
    assert other.post(endpoint, headers=signed_in(other, 2), data={"review": review, "event": second}).status_code == 400
    selected = {"review": review, "event": second}
    assert lookup_client.post(endpoint, headers=headers, data=selected).status_code == 303
    assert lookup_client.post(endpoint, headers=headers, data=selected).status_code == 303
    with lookup_client.application.app_context():
        event = Event.query.one()
        assert (event.name, event.city, event.created_by) == ("Summit", "Paris", 1)
        assert event.start_date.isoformat() == "2027-06-12"
        assert event.cfp_deadline.isoformat() == "2027-04-12"
        assert event.cfp_url == "https://cfp.example.net/2027"
        assert event.end_date is None and event.country is None
    assert lookup_client.post(endpoint, headers=headers, data={"review": review, "event": first}).status_code == 303
    with lookup_client.application.app_context():
        assert Event.query.count() == 2


def test_continuing_preserves_all_review_rows_and_checked_indexes(lookup_client):
    from app.tracker import cli_research

    first, second = "https://example.org/first", "https://example.org/second"

    def research_source(url, focus, *, provider, after=None):
        assert focus == "Summits" and provider == "codex"
        if after is not None:
            assert url == first and after == {"name": "Summit 10"}
            numbers = range(10, 15)
        else:
            numbers = range(1, 11) if url == first else range(15, 25)
        events = []
        for number in numbers:
            name = f"Summit {number}"
            events.append({"sources": [{"url": url, "text": f"{name} will take place this summer."}],
                           "facts": [{"field": "name", "value": name, "source": 1, "quote": name}]})
        return {"events": events, "more_available": url == first and after is None}

    headers = signed_in(lookup_client)
    with patch.object(cli_research, "research_event_source", side_effect=research_source) as research:
        initial = lookup_client.post("/events/import", headers=headers,
                                     data={"urls": f"{first}\n{second}", "focus": "Summits"})
        page = initial.get_data(as_text=True)
        assert page.count("data-event-row") == 20
        assert 'data-page-size="12"' in page
        token = re.search(r'name="review" value="([^"]+)"', page)[1]
        choices = re.findall(r'name="event" value="([^"]+)"', page)
        assert lookup_client.post("/events/import/more", data={"review": token}).status_code == 400
        other = lookup_client.application.test_client()
        assert other.post("/events/import/more", headers=signed_in(other), data={"review": token}).status_code == 400
        continued = lookup_client.post("/events/import/more", headers=headers,
                                       data={"review": token, "event": [choices[0], choices[19]]})
    assert research.call_count == 3
    assert continued.status_code == 200
    page = continued.get_data(as_text=True)
    assert page.count("data-event-row") == 24
    assert 'data-page="1"' in page
    assert "Find more events" not in page
    assert re.findall(r'id="event-choice-(\d+)" checked', page) == ["0", "19"]
    continued_choices = re.findall(r'name="event" value="([^"]+)"', page)
    assert continued_choices[:20] == choices
    assert lookup_client.post("/events/import/save", headers=headers,
                              data={"review": token, "event": [choices[0], choices[19], continued_choices[23]]}).status_code == 303
    with lookup_client.application.app_context():
        assert {event.name for event in Event.query.all()} == {"Summit 1", "Summit 24", "Summit 14"}


def test_find_all_batches_only_continue_requested_pending_sources(lookup_client):
    from app.tracker import cli_research

    first, stalled = "https://example.org/first", "https://example.org/stalled"

    def research_source(url, focus, *, provider, after=None):
        assert provider == "claude"
        if url == stalled:
            name, more = "Stalled Summit", True
        else:
            number = 1 if after is None else int(after["name"].split()[-1]) + 1
            name, more = f"Summit {number}", number < 3
        return {"events": [{"sources": [{"url": url, "text": name}],
                            "facts": [{"field": "name", "value": name, "source": 1, "quote": name}]}],
                "more_available": more}

    headers = {**signed_in(lookup_client), "Accept": "application/json"}
    with patch.object(cli_research, "research_event_source", side_effect=research_source) as research:
        initial = lookup_client.post("/events/import", headers=headers,
                                     data={"urls": f"{first}\n{stalled}", "provider": "claude"}).json
        assert initial["count"] == 2 and set(initial["pending"]) == {first, stalled}
        endpoint = "/events/import/more"
        token = initial["review"]
        assert lookup_client.post(endpoint, headers={"Accept": "application/json"}, data={"review": token}).status_code == 400
        second = lookup_client.post(endpoint, headers=headers,
                                    data={"review": token, "source": [first, stalled], "provider": "codex"}).json
        assert second["count"] == 3 and second["pending"][stalled] == initial["pending"][stalled]
        third = lookup_client.post(endpoint, headers=headers, data={"review": token, "source": [first, "https://other.example/"]}).json
        assert third["count"] == 4 and set(third["pending"]) == {stalled}
        assert research.call_count == 5

    review = lookup_client.get(third["url"])
    assert review.status_code == 200 and review.data.count(b"data-event-row") == 4
    assert b"Research by Claude" in review.data
    assert b"Claude could not advance through this listing." in review.data
    other = lookup_client.application.test_client()
    signed_in(other)
    assert other.get(third["url"]).status_code == 404
    with lookup_client.application.app_context():
        assert Event.query.count() == 0


def test_batch_research_requires_full_http_urls(lookup_client):
    headers = signed_in(lookup_client)
    with patch("app.tracker.cli_research.run_web_cli") as codex:
        for urls in ["event list", "file:///tmp/events", "https://name:password@example.org/", ""]:
            assert lookup_client.post("/events/import", headers=headers, data={"urls": urls}).status_code == 400
        assert lookup_client.post("/events/import", headers=headers,
                                  data={"urls": "https://example.org/events", "provider": "unknown"}).status_code == 400
        codex.assert_not_called()


def test_batch_timeout_retries_the_listing_and_keeps_results_from_other_sites(lookup_client):
    from app.tracker import cli_research

    def codex(command, *, input, timeout, **kwargs):
        url = json.loads(input.splitlines()[-1])["urls"][0]
        if url.endswith("/unavailable") or (url.endswith("/slow") and timeout == cli_research.EVENT_RESEARCH_TIMEOUT):
            raise TimeoutExpired(command, timeout)
        index = 1 if url.endswith("/slow") else 0
        response = {"events": [event_batch_answer()["events"][index]], "more_available": False}
        lines = [
            {"type": "item.completed", "item": {"type": "web_search"}},
            {"type": "item.completed", "item": {"type": "agent_message", "text": json.dumps(response)}},
        ]
        return Mock(returncode=0, stdout="\n".join(json.dumps(line) for line in lines))

    urls = [f"https://example.org/{path}" for path in ("slow", "unavailable", "fast")]
    with patch.object(cli_research.subprocess, "run", side_effect=codex) as run:
        response = lookup_client.post("/events/import", headers=signed_in(lookup_client), data={"urls": "\n".join(urls)})

    assert response.status_code == 200
    page = response.get_data(as_text=True)
    assert "2027-06-12" in page and "2026-06-12" in page
    assert "The detailed search timed out. These results use the event listing." in page
    assert "Codex reached its time limit on both attempts for this site." in page
    searches = [json.loads(call.kwargs["input"].splitlines()[-1])["urls"][0] for call in run.call_args_list]
    assert [searches.count(url) for url in urls] == [2, 2, 1]


@pytest.mark.parametrize("provider", ["codex", "claude"])
def test_batch_research_uses_the_paired_worker(lookup_client, provider):
    from app.tracker import cli_research
    from research_worker import create_worker

    token = Fernet.generate_key().decode()
    worker = create_worker(token).test_client()
    with lookup_client.application.app_context():
        db.session.add(ResearchWorker(user_id=1, port=21000, token=token))
        db.session.commit()

    def forward(session, address, *, headers, data, timeout, allow_redirects):
        assert address == "http://127.0.0.1:21000/research"
        assert b"example.org" not in data
        response = worker.post("/research", headers=headers, data=data)
        return Mock(status_code=response.status_code, content=response.data)

    url = "https://example.org/events"
    with patch.object(cli_research.requests.Session, "post", forward), \
         patch.object(cli_research, "research_event_source", return_value=event_batch_answer()) as laptop, \
         patch.object(cli_research, "collect_event_research", wraps=cli_research.collect_event_research) as collect:
        headers = signed_in(lookup_client)
        response = lookup_client.post("/events/import", headers=headers, data={"urls": url, "provider": provider})
        token = re.search(rb'name="review" value="([^"]+)"', response.data)[1].decode()
        continued = lookup_client.post("/events/import/more", headers=headers, data={"review": token})
    assert response.status_code == 200
    assert b"Import selected events" in response.data
    assert continued.status_code == 200
    assert f"{provider.capitalize()} could not advance through this listing." in continued.get_data(as_text=True)
    assert continued.data.count(b"data-event-row") == 2
    assert laptop.call_count == 2
    assert [call.kwargs["provider"] for call in laptop.call_args_list] == [provider, provider]
    assert laptop.call_args.kwargs["after"] == {"name": "Summit", "start_date": "2027-06-12", "website": "https://example.org/2027"}
    collect.assert_not_called()
