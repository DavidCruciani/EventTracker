# EventTracker

EventTracker helps a team plan conference attendance. Use it to keep track of event dates and calls for papers (CFPs), record who is going, and keep submissions, places to stay, and travel notes together.

## Run locally

From the repository root, create a Python virtual environment and install the dependencies. Python 3.12 works with this checkout.

```sh
python3 -m venv env
. env/bin/activate
python -m pip install -r requirements.txt
cp -n config.py.default config.py
python -c 'import secrets; print(secrets.token_hex(32))'
```

Paste the generated value into `Config.SECRET_KEY` in `config.py`. The default development settings listen on `127.0.0.1:7009` and store events, accounts, and sessions in `instance/eventtracker.sqlite`.

For a **new database**, run the initializer once. It creates the tables, six event tags, and an administrator account.

```sh
python app.py -i
```

Start the development server with the virtual environment active. If you already have an initialized database, start here on subsequent runs.

```sh
./launch.sh -l
```

Open [EventTracker](http://127.0.0.1:7009). Sign in with `admin@admin.admin` and the initial password `admin`. Open your name in the sidebar, select **Edit Profile**, and change the password. Administrators can create additional accounts from **Users**.

## Plan an event

1. Open **Events → New Event**. Enter the dates and location. Add a CFP deadline if you plan to submit a talk. For a returning conference, open its previous event and choose **New Edition** to link the two.
2. Open the event and select **Register** to include it in your own attendance statistics. **Calendar** shows dated events and can include CFP deadlines. **Map** shows events, hotels, and restaurants that have coordinates.
3. Use **Submissions** to record a talk against an event and update its status. Use **Travel Prep** to record bookings, insurance, and validity dates. Hotels and restaurants can be associated with an event.
4. Open **Statistics** to compare all events with your registered events by year. Select **Table** on the chart for the counts behind the bars. Travel days count the inclusive duration of registered events starting in the current year.

## Import events from websites

1. Open **Events → Import Events** and paste up to five public URLs, one per line. Start with a GitHub README or data file containing the event list, an event calendar, or an organizer’s website. Use the optional search filter to limit the search by date, location, or topic.
2. Choose **Codex** or **Claude** as the research provider. Select **Find all events** to keep searching until the provider reaches the end of each listing or can no longer advance. You can stop after the current batch and review what it found. The provider follows event links for details such as dates, location, and the CFP deadline. If a detailed search times out, it retries using the listing. The review keeps results from other sites and shows which searches were limited.
3. Browse the review with **Previous** and **Next**, and open **Details and sources** to check individual results. **Find events** starts with one batch. Use **Find more events** on the last page for another batch, or **Find all remaining events** to keep going automatically. Every batch uses the provider chosen for the original search. Your checkboxes are preserved, and newly found events start unchecked.
4. Check the events you want or use **Select all found events** to select every event already loaded across all pages. Select **Import selected events** to save. If the same name and start date already exist, EventTracker skips the duplicate. For events without a start date, it matches the name and website.

Import runs the selected CLI on your paired laptop if you have a pairing. Otherwise it runs on the server. Follow the Codex or Claude setup below and restart paired workers after updating them.

## Look up a conference

In the new event, edit event, or new edition form, expand **Look up a conference**. Select a research provider and ask a question such as “Find the dates and venue for the next FOSDEM.” Review the excerpts and source links, apply the fields you want, then save the event.

Each lookup also searches for the official CFP and its submission deadline. The results show the deadline first with a quotation and source link. The event stores the calendar date. Check the quotation for the published cutoff time and time zone. Mention a track in your request if it has its own deadline. Published proposal caps and abstract length limits appear as reference information.

| Research provider | Web research | Extracts event fields |
| --- | --- | --- |
| Codex | Codex CLI with live web search | Codex |
| Claude | Claude Code CLI with web tools | Claude |
| Codex web research + local Qwen extraction | Codex CLI | Your local Ollama model |
| Claude web research + local Qwen extraction | Claude Code CLI | Your local Ollama model |
| Ollama web tools + local Qwen extraction | Ollama’s hosted web tools | Your local Ollama model |

**Codex and Claude setup.** By default, install the chosen CLI on the Flask server, make it available on the server process’s `PATH`, and sign in as the account that runs Flask. You can also run the CLI on your laptop using the SSH setup below. Lookups send the conference query to the chosen provider and use the signed-in account’s allowance. [Codex non-interactive mode](https://developers.openai.com/codex/noninteractive) · [Claude Code CLI](https://code.claude.com/docs/en/headless)

**Ollama setup.** Run Ollama on a machine reachable from Flask. The default address is `http://127.0.0.1:11434`. Check for `qwen3.8:27b` with `ollama list`, or install it with `ollama pull qwen3.8:27b`.

For **Ollama web tools** mode, set `OLLAMA_API_KEY` in `config.py` or in the Flask server environment, then restart EventTracker. Your local model chooses what to search and which pages to read. EventTracker sends those queries and URLs to Ollama’s hosted `web_search` and `web_fetch` tools. You can also paste an organizer’s URL to fetch that page directly through Ollama. [Create an Ollama API key](https://ollama.com/settings/keys) · [Ollama web tools](https://docs.ollama.com/capabilities/web-search)

If lookup returns HTTP 402, the account associated with the key needs usage credits or a subscription for hosted web tools. This applies even when Qwen runs locally. [Ollama plans](https://ollama.com/plans)

| Setting | Default | Purpose |
| --- | --- | --- |
| `OLLAMA_API_KEY` | Unset | Required only for the Ollama web tools option. |
| `OLLAMA_MODEL` | `qwen3.8:27b` | Model installed on your Ollama server for structured extraction. |
| `OLLAMA_BASE_URL` | `http://127.0.0.1:11434` | Address of that server, as seen by Flask. |

### Run Codex or Claude on your laptop over SSH

Each EventTracker account can pair its own laptop. Codex and Claude use that laptop’s CLI login for the account’s conference and CFP lookups. Each pairing gets a private token and a unique server port. Users without a pairing use the server CLI.

**Upgrading an existing server.** Install the updated requirements on both machines. From the server checkout with its virtual environment active, run the additive database migration once, using the same Flask configuration and database as the running server. For the default development configuration:

```sh
FLASKENV=development flask --app 'app:create_app()' init-research-workers
```

Restart EventTracker. Remove the old global `RESEARCH_WORKER_TOKEN` and `RESEARCH_WORKER_PORT` from the server configuration or environment. Each user who previously shared that worker should create a personal pairing.

1. On your laptop, use the same EventTracker version as the server and install the Python requirements as in **Run locally**. Sign in to the CLI you use. Check with `codex login status` or `claude auth status`.
2. Sign in to EventTracker, open **Account → Laptop research worker**, and choose **Pair my laptop**. Under **Show pairing details**, copy the two commands to start the worker in your laptop checkout. The first sets your personal token in the laptop environment.
3. In another laptop terminal, run the SSH command from the same pairing details. Replace `user@server` with your usual SSH destination. Leave your browser’s existing SSH forward running. The reverse forward connects your assigned port on the server to `127.0.0.1:7010` on your laptop. The SSH server must allow remote forwarding and share its loopback network with EventTracker.
4. Keep the laptop awake with the worker and tunnel running. In the event form, select **Codex** or **Claude** for the entire lookup. Either **+ local Qwen extraction** option sends the laptop’s web excerpts to the server’s configured `OLLAMA_BASE_URL`.

A disconnected tunnel produces an error for its owner. **Replace pairing** issues a new token and port if a token is lost or a port is occupied. Stop the old tunnel and worker and run the updated commands. **Disconnect laptop** removes the pairing and restores server CLI lookups for your account.

## API

The signed-in account page displays your API key. Use it in the `X-API-KEY` header. To list upcoming events from a local instance, set `EVENTTRACKER_API_KEY` in your shell and run:

```sh
curl --fail --header "X-API-KEY: $EVENTTRACKER_API_KEY" \
  'http://127.0.0.1:7009/api/tracker/events?upcoming=1'
```

Browse the interactive endpoint reference on a running instance. [Local API reference](http://127.0.0.1:7009/api/)

## Development

The Flask application factory lives in `app/__init__.py`. Account routes live in `app/account/`, event and travel routes in `app/tracker/`, and SQLAlchemy models in `app/db_class/db.py`. Jinja renders the HTML. Vue powers the interactive views.

The dashboard and Statistics page use locally bundled Vitrine components. Running EventTracker requires no frontend build. The integration guide covers the data bindings, asset updates, and browser checks. [Vitrine integration guide](doc/vitrine.md)
