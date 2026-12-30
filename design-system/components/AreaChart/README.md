The same chart as LineChart with the area fill on. Use it for volume over time. Set stacked to show how parts add up to a total. All LineChart props work here.

## Use
- Start the axis at zero. An area chart is read by its size.
- Put the largest series at the bottom of a stack.

## Avoid
- Do not stack series that are not parts of one total.
- Do not stack more than 5 areas. The upper layers become hard to read.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `series` | {name: string, data: (number\|null)[], color?: number\|string}[] | `[]` | One entry per area. |
| `labels` | string[] | `[]` | X axis labels. |
| `stacked` | boolean | `false` | Stack the areas to show the total. |
| `curve` | "smooth" \| "linear" \| "step" | `"smooth"` | Line shape. |
| `height` | number | `260` | Chart height in px. |
| `legend` | boolean | `true for 2+ series` | Clickable legend. |
| `valueFormat` | (n: number) => string | `compact` | Formats ticks and tooltip values. |
| `title / description / tableView / referenceLines` | — | — | Same as LineChart. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
