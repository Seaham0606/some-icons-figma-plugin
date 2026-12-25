# Some Icons Figma plugin: rules for people and agents

The styles are **Line**, **Fill**, **Variable/Line**, **Variable/Fill** and **Color**, with the
`index.json` keys `line`, `fill`, `variableLine`, `variableFill` and `color`. The plugin offers Line and
Fill (Color is behind a flag). Figma is the source of truth. Do not use "Outline" or "Filled" as style
names. `npm run check:names` fails when one comes back. CSS `outline` and SVG `fill` are other things.
