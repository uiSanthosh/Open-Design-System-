A responsive SVG bar chart. Bars are at most 24px thick with a 4px rounded end and a 2px gap between neighbors. It supports grouped, stacked and horizontal layouts, negative values, reference lines, value labels and a table view. Hover or arrow keys show a tooltip for each category.

## Use
- Start the axis at zero.
- Sort a horizontal chart from largest to smallest.
- Use horizontal bars when labels are long.

## Avoid
- Do not cut the axis. A shortened bar misleads.
- Do not use more than 4 series in a grouped chart.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `series` | {name: string, data: number[], color?: number\|string}[] | `[]` | One entry per bar color. |
| `labels` | string[] | `[]` | Category names. |
| `horizontal` | boolean | `false` | Bars grow to the right. Good for long labels. |
| `stacked` | boolean | `false` | Stack series on top of each other. |
| `height` | number | `260` | Chart height in px. |
| `grid` | boolean | `true` | Hairlines behind the bars. |
| `legend` | boolean | `true for 2+ series` | Clickable legend. |
| `tooltip` | boolean | `true` | Tooltip on hover and arrow keys. |
| `valueLabels` | boolean | `true for one series` | Print the value at the end of each bar. |
| `valueFormat` | (n: number) => string | `compact` | Formats values. |
| `referenceLines` | {value: number, label?: string}[] | `[]` | Dashed target line. |
| `title / description / tableView` | — | — | Same as LineChart. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
