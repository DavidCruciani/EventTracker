# Vitrine in EventTracker

The dashboard and Statistics page display personal totals with `<vt-stats>`. Statistics also uses `<vt-chart>` to compare all dated events with the current user's registered events. The chart includes a table and CSV download. [Upstream component examples](https://ecrou-exact.github.io/vitrine/examples.html)

## Data and theme

Both pages fetch `GET /api/tracker/stats` with the signed-in user's API key and pass the results to Vitrine as JavaScript properties. The dashboard maps the response to tiles with a label and value. Statistics also builds one chart row per year, using zero for years in which the user has no registrations.

`app/static/js/statistics.js` registers the components, configures Vue to treat `vt-*` tags as custom elements, and synchronizes Vitrine with the sidebar theme switch. The page templates own the labels and data mapping. The chart loads ECharts from Flask's static directory when it first draws a plot.

## Refresh the bundled assets

The checked-in assets come from Vitrine 0.14.0 at commit `07ab87825dfbe100b5a3357e4d42b8789f76ffad`. The bundle contains the statistics and chart components and their shared dependencies. Keep the ECharts module under `vendor/` next to `esm/`, together with the upstream license and third-party notices. [Pinned Vitrine source](https://github.com/ecrou-exact/vitrine/tree/07ab87825dfbe100b5a3357e4d42b8789f76ffad)

To reproduce the bundle, run the following from the EventTracker repository root with Git, Node.js and npm available. For an upgrade, select the new upstream revision and update the recorded version and commit here.

```sh
target="$PWD/app/static/vitrine"
build_dir=$(mktemp -d)
git clone https://github.com/ecrou-exact/vitrine.git "$build_dir"
cd "$build_dir"
git checkout --detach 07ab87825dfbe100b5a3357e4d42b8789f76ffad
npm ci
node scripts/build.js
printf '%s\n' "export { configure } from './dist/esm/vt-stats.js';" \
  "import './dist/esm/vt-chart.js';" |
  ./node_modules/.bin/esbuild --bundle --format=esm --minify \
    --legal-comments=inline --outfile="$target/esm/widgets.js"
cp dist/vendor/echarts.js "$target/vendor/"
cp LICENSE THIRD_PARTY_NOTICES.md "$target/"
```

## Check the integration

1. Sign in to a fresh local instance. Confirm the dashboard shows four zero totals. Statistics should invite you to add a dated event.
2. Create two dated events in different years and register for one. Under **Statistics → Events per Year → Table**, each year should show one event in **All Events**. Only the year you registered for should show one in **My Events**.
3. Switch between Chart and Table and toggle the sidebar theme. The chart and totals should follow the theme while preserving their values.
4. In browser developer tools, block `/api/tracker/stats` and reload. The Statistics page should show a load error. Remove the block and reload to restore the figures.
