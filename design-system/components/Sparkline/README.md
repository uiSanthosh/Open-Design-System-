A tiny chart with no axes, for tables and stat tiles. It is a line, a filled line or small bars, and the last point is marked. It is not interactive, so put the exact number next to it.

## Use
- Show 8 to 30 points.
- Always print the current value beside it.

## Avoid
- Do not use it to compare exact values. It has no axis.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `data` | (number\|null)[] | `[]` | Values from oldest to newest. |
| `width` | number | `96` | Width in px. |
| `height` | number | `32` | Height in px. |
| `color` | number \| string | `1` | Chart slot 1 to 8 or any CSS color. |
| `variant` | "line" \| "bar" | `"line"` | Line or small bars. |
| `area` | boolean | `false` | Fill under the line. |
| `endDot` | boolean | `true` | Mark the last point. |
| `curve` | "smooth" \| "linear" \| "step" | `"smooth"` | Line shape. |
| `ariaLabel` | string | — | Overrides the spoken description. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
