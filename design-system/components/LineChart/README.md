A responsive SVG line chart with no dependencies. It draws a hover crosshair with one tooltip for every series, a clickable legend that hides series, dashed reference lines and a table view. Arrow keys read values one point at a time. Colors come from the eight --chart tokens, in a fixed order that stays distinct for colorblind readers.

## Use
- Use one line per entity and keep each entity on the same color everywhere.
- Give two or more series a legend. A single series needs only a title.
- Use referenceLines for a target or limit instead of a second axis.
- Turn on tableView when exact numbers matter.

## Avoid
- Do not plot more than 8 series. Group the rest into Other or use small charts.
- Do not use two y axes. Split into two charts instead.
- Do not put a number on every point. Let the tooltip carry values.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `series` | {name: string, data: (number\|null)[], color?: number\|string}[] | `[]` | One entry per line. color is a chart slot 1 to 8 or any CSS color. null breaks the line. |
| `labels` | string[] | `[]` | X axis labels, one per data point. |
| `height` | number | `260` | Chart height in px. Width fills the container. |
| `curve` | "smooth" \| "linear" \| "step" | `"smooth"` | Line shape. |
| `area` | boolean | `false` | Fill under each line with a light wash. |
| `stacked` | boolean | `false` | Stack areas. Use with area. |
| `grid` | boolean | `true` | Horizontal hairlines. |
| `legend` | boolean | `true for 2+ series` | Clickable legend. Click to hide a series. |
| `tooltip` | boolean | `true` | Crosshair and tooltip on hover and arrow keys. |
| `dots` | boolean | `false` | Show a dot on every point. |
| `yMin` | number | — | Force the axis minimum. |
| `yMax` | number | — | Force the axis maximum. |
| `valueFormat` | (n: number) => string | `compact` | Formats ticks, tooltip values and the table. |
| `referenceLines` | {value: number, label?: string}[] | `[]` | Dashed target or limit lines. |
| `title` | string | — | Heading above the chart. |
| `description` | string | — | Small text under the title. |
| `tableView` | boolean | `false` | Show a Chart and Table switch. |
| `ariaLabel` | string | — | Overrides the spoken summary. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
