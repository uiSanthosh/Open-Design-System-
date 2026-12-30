A donut or pie chart drawn with SVG. Segments have a 2px gap. Hover or focus a segment to see its value and share in the center. The legend lists every value and hides a segment when clicked. Use it for a few parts of one whole.

## Use
- Use 2 to 5 segments that add up to one whole.
- Order segments from largest to smallest.

## Avoid
- Do not use it to compare values over time. Use a bar or line chart.
- Do not use more than 6 segments. Group the rest into Other.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `data` | {name: string, value: number, color?: number\|string}[] | `[]` | The parts of the whole. |
| `size` | number | `200` | Diameter in px. |
| `thickness` | number | `24` | Ring width in px. |
| `pie` | boolean | `false` | Draw a filled pie instead of a ring. |
| `centerValue` | string | `sum` | Large text in the center. |
| `centerLabel` | string | `"Total"` | Small text under the center value. |
| `legend` | "right" \| "bottom" \| false | `"right"` | Legend position. |
| `valueFormat` | (n: number) => string | `compact` | Formats values. |
| `title / description / tableView` | — | — | Same as LineChart. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
