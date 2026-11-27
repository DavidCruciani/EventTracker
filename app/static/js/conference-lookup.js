const panel = document.getElementById('conference-lookup');
const searchForm = panel.querySelector('form');
const eventForm = document.getElementById('event-form');
const status = panel.querySelector('[role="status"]');
const results = panel.querySelector('[data-results]');
const apply = panel.querySelector('[data-apply]');

function showSuggestion({ field, value, url, quote }) {
    const input = eventForm.elements.namedItem(field);
    const row = document.createElement('div');
    row.className = 'list-group-item';
    const label = document.createElement(input ? 'label' : 'div');
    label.className = 'd-block';
    const title = document.createElement('strong');
    if (field === 'cfp_limit') {
        title.textContent = 'CFP submission limit';
    } else {
        const choice = document.createElement('input');
        choice.type = 'checkbox';
        choice.className = 'form-check-input me-2';
        choice.checked = !input.value;
        choice.name = field;
        choice.value = value;
        title.textContent = input.parentElement.querySelector('label').textContent;
        label.append(choice);
    }
    label.append(title, ' — ', value);

    const citation = document.createElement('a');
    citation.href = url;
    citation.target = '_blank';
    citation.rel = 'noopener noreferrer';
    citation.textContent = new URL(url).hostname;
    const evidence = document.createElement('small');
    evidence.className = 'd-block text-muted';
    evidence.append('“', quote, '” ', citation);
    row.append(label, evidence);
    results.append(row);
}

searchForm.addEventListener('submit', async event => {
    event.preventDefault();
    const search = searchForm.querySelector('button');
    search.disabled = true;
    apply.hidden = true;
    results.replaceChildren();
    status.textContent = 'Searching conference pages and extracting details…';
    try {
        const response = await fetch(searchForm.action, {
            method: 'POST',
            headers: { 'X-CSRFToken': eventForm.elements.csrf_token.value },
            body: new FormData(searchForm),
        });
        const isJson = response.headers.get('content-type')?.includes('application/json');
        if (response.redirected || (response.status === 400 && !isJson)) {
            throw new Error('Reload this page to renew your session, then try again.');
        }
        if (!isJson) {
            throw new Error('Conference lookup is unavailable. Try again.');
        }
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Conference lookup failed.');
        const priority = ['cfp_deadline', 'cfp_url', 'cfp_limit'];
        const rank = field => priority.includes(field) ? priority.indexOf(field) : priority.length;
        data.suggestions.sort((a, b) => rank(a.field) - rank(b.field)).forEach(showSuggestion);
        apply.hidden = !results.querySelector('input');
        status.textContent = data.suggestions.length
            ? 'Review the sources and choose any fields to apply.'
            : 'No sourced details found. Try a longer conference name, city, or edition year.';
        if (data.suggestions.length && !data.suggestions.some(item => item.field === 'cfp_deadline')) {
            status.textContent += ' No single CFP submission deadline was verified for this lookup.';
        }
    } catch (error) {
        status.textContent = error.message;
    } finally {
        search.disabled = false;
    }
});

apply.addEventListener('click', () => {
    const selected = results.querySelectorAll('input:checked');
    if (!selected.length) {
        status.textContent = 'Select at least one field.';
        return;
    }
    for (const choice of selected) {
        const input = eventForm.elements.namedItem(choice.name);
        if (['address', 'city', 'country'].includes(choice.name) && input.value !== choice.value) {
            eventForm.elements.latitude.value = '';
            eventForm.elements.longitude.value = '';
        }
        input.value = choice.value;
        input.dispatchEvent(new Event('input', { bubbles: true }));
        choice.checked = false;
    }
    status.textContent = 'Selected fields applied. Review the event and choose Save Event when ready.';
});
