const researchForm = document.getElementById('event-research-form');
const researchButton = researchForm.querySelector('button[type="submit"]');
const researchStatus = document.getElementById('event-research-status');
const findAllButton = document.getElementById('find-all-events');
const activity = document.getElementById('event-import-activity');
const progress = document.getElementById('event-import-progress');
const stopButton = document.getElementById('stop-event-research');
let findingAll = false;
let stopAfterBatch = false;
let review = setupReview();

findAllButton.hidden = false;
findAllButton.addEventListener('click', () => findAllEvents(true));
stopButton.addEventListener('click', () => {
    stopAfterBatch = true;
    stopButton.disabled = true;
    progress.textContent = 'Stopping after the current batch…';
});

researchForm.addEventListener('submit', event => {
    if (findingAll) {
        event.preventDefault();
        return;
    }
    researchButton.disabled = true;
    findAllButton.disabled = true;
    researchStatus.textContent = 'Researching events. This can take a few minutes.';
});

window.addEventListener('pageshow', () => {
    researchButton.disabled = findingAll;
    findAllButton.disabled = findingAll;
    researchStatus.textContent = '';
    review?.reset();
});

document.getElementById('event-review-heading')?.focus();

function setupReview({ selected, startPage } = {}) {
    const form = document.getElementById('event-import-form');
    if (!form) return null;

    const importButton = form.querySelector('[data-import-events]');
    const loadMore = form.querySelector('[data-load-more]');
    const findRemaining = form.querySelector('[data-find-all-remaining]');
    const selectionCount = document.getElementById('event-selection-count');
    const selectAll = document.getElementById('select-all-events');
    const choices = [...form.querySelectorAll('input[name="event"]')];
    const rows = [...form.querySelectorAll('[data-event-row]')];
    const pager = form.querySelector('[data-event-pager]');
    const pageStatus = form.querySelector('[data-page-status]');
    const previous = form.querySelector('[data-previous]');
    const next = form.querySelector('[data-next]');
    const pageSize = Number(form.dataset.pageSize);
    const lastPage = Math.ceil(rows.length / pageSize) - 1;
    let page = Math.min(startPage ?? Number(form.dataset.page), lastPage);
    let submitting = false;

    if (selected) choices.forEach(choice => { choice.checked = selected.has(choice.value); });

    function updateSelection() {
        const count = choices.filter(choice => choice.checked).length;
        importButton.disabled = findingAll || submitting || count === 0;
        if (loadMore) loadMore.disabled = findingAll;
        if (findRemaining) findRemaining.disabled = findingAll || submitting;
        selectAll.checked = count === choices.length;
        selectAll.indeterminate = count > 0 && count < choices.length;
        selectionCount.textContent = `${count} of ${choices.length} found selected`;
    }

    function showPage() {
        const start = page * pageSize;
        const end = Math.min(start + pageSize, rows.length);
        rows.forEach((row, index) => { row.hidden = index < start || index >= end; });
        previous.disabled = page === 0;
        next.disabled = page === lastPage;
        if (loadMore) loadMore.hidden = page < lastPage;
        pageStatus.textContent = `Page ${page + 1} of ${lastPage + 1} · Events ${start + 1}–${end} of ${rows.length} found`;
    }

    selectAll.closest('[data-select-all]').hidden = false;
    pager.hidden = lastPage === 0 && !loadMore;
    if (findRemaining) {
        findRemaining.hidden = false;
        findRemaining.addEventListener('click', () => findAllEvents(false));
    }
    showPage();
    updateSelection();
    selectAll.addEventListener('change', () => {
        choices.forEach(choice => { choice.checked = selectAll.checked; });
    });
    form.addEventListener('change', updateSelection);
    previous.addEventListener('click', () => {
        page -= 1;
        showPage();
    });
    next.addEventListener('click', () => {
        page += 1;
        showPage();
    });
    form.addEventListener('submit', event => {
        if (submitting || findingAll) {
            event.preventDefault();
            return;
        }
        submitting = true;
        updateSelection();
        selectionCount.textContent = event.submitter === loadMore ? 'Finding more events…' : 'Importing selected events…';
    });

    return {
        summary: { review: form.elements.review.value, url: form.dataset.url, count: rows.length, pending: JSON.parse(form.dataset.pending) },
        continueUrl: loadMore?.formAction,
        selection: () => ({ selected: new Set(choices.filter(choice => choice.checked).map(choice => choice.value)), startPage: page }),
        updateSelection,
        reset: () => { submitting = false; updateSelection(); },
    };
}

async function postResearch(url, data) {
    const response = await fetch(url, { method: 'POST', headers: { Accept: 'application/json' }, body: data });
    if (!response.headers.get('content-type')?.includes('application/json')) {
        throw new Error('Research is unavailable. Reload EventTracker if your session expired.');
    }
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Event research stopped.');
    return result;
}

async function showReview(summary, options) {
    const response = await fetch(summary.url, { cache: 'no-store' });
    if (!response.ok) throw new Error('Could not open the saved review.');
    const html = new DOMParser().parseFromString(await response.text(), 'text/html');
    const nextReview = html.getElementById('event-import-review');
    if (!nextReview) throw new Error('Could not open the saved review.');
    document.getElementById('event-import-review').replaceWith(nextReview);
    review = setupReview(options);
    document.getElementById('event-review-heading')?.focus();
}

async function findAllEvents(startNew) {
    if (findingAll || (startNew && !researchForm.reportValidity())) return;
    findingAll = true;
    stopAfterBatch = false;
    researchButton.disabled = true;
    findAllButton.disabled = true;
    activity.hidden = false;
    stopButton.hidden = false;
    stopButton.disabled = false;
    progress.textContent = 'Finding events…';
    review?.updateSelection();

    let summary = startNew ? null : review.summary;
    const continueUrl = startNew ? researchForm.dataset.continueUrl : review.continueUrl;
    const attempted = new Map();
    try {
        if (startNew) summary = await postResearch(researchForm.action, new FormData(researchForm));
        while (!stopAfterBatch) {
            const data = new FormData();
            data.set('csrf_token', researchForm.elements.csrf_token.value);
            data.set('review', summary.review);
            for (const [url, cursor] of Object.entries(summary.pending)) {
                const key = JSON.stringify(cursor);
                if (!attempted.has(url)) attempted.set(url, new Set());
                const cursors = attempted.get(url);
                if (cursors.has(key)) continue;
                cursors.add(key);
                data.append('source', url);
            }
            if (!data.has('source')) break;
            progress.textContent = `Found ${summary.count} events. Looking for more…`;
            summary = await postResearch(continueUrl, data);
        }
        const pending = Object.keys(summary.pending).length > 0;
        const status = pending ? (stopAfterBatch ? 'Search stopped.' : 'The research provider could not advance through every listing.') : '';
        progress.textContent = [`${summary.count} events ready to review.`, status].filter(Boolean).join(' ');
    } catch (error) {
        progress.textContent = error.message;
    }

    stopButton.hidden = true;
    try {
        if (summary) await showReview(summary, startNew ? undefined : review.selection());
    } catch (error) {
        progress.textContent = `${progress.textContent} ${error.message}`;
    } finally {
        findingAll = false;
        researchButton.disabled = false;
        findAllButton.disabled = false;
        review?.updateSelection();
    }
}
