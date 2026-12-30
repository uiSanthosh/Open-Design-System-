A card for one key number. It shows a label, a large value, the change since before in green or red, and an optional sparkline. Set invert when a lower number is better. Set loading to show placeholders.

## Use
- Put 3 or 4 tiles in a row at the top of a dashboard.
- Format the value yourself, with units and separators.

## Avoid
- Do not color the number itself. Color only the change.
- Do not show a trend with fewer than 6 points.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `label` | string | — | What the number is. |
| `value` | node | — | The number, already formatted. |
| `delta` | number \| string | — | Change in percent. A number gets a + sign and %. Up is green, down is red. |
| `deltaLabel` | string | — | Small text after the change, such as "vs last month". |
| `invert` | boolean | `false` | Lower is better, so down is green. |
| `trend` | number[] | — | Points for the sparkline. |
| `icon` | icon name | — | Small icon before the label. |
| `loading` | boolean | `false` | Skeleton placeholders. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
