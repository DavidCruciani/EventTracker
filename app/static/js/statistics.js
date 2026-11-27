import { configure } from '../vitrine/esm/widgets.js';

export function createStatisticsApp(options) {
    const root = document.documentElement;
    const syncTheme = () => configure({ theme: root.dataset.bsTheme || 'light' });
    syncTheme();
    new MutationObserver(syncTheme).observe(root, { attributes: true, attributeFilter: ['data-bs-theme'] });

    const app = Vue.createApp(options);
    app.config.compilerOptions.isCustomElement = tag => tag.startsWith('vt-');
    return app;
}

export async function fetchTrackerData(url, apiKey) {
    const response = await fetch(url, { headers: { 'X-API-KEY': apiKey } });
    if (!response.ok) throw new Error(`Request failed (${response.status})`);
    return response.json();
}
