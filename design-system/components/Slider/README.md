A slider with a 6px rail and 16px thumbs. Pass an array for a range with two thumbs.

## Use
- Show the current value next to the slider, or use the tooltip.
- Keyboard: arrows move by step, PageUp/PageDown by 10%, Home/End jump.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `value / defaultValue` | number \| [number, number] | `0` | An array turns on range mode. |
| `range` | boolean | `false` | Range with default 25 and 75. |
| `min / max / step` | number | `0 / 100 / 1` |  |
| `tooltip` | boolean \| "always" | `false` | Value bubble on hover, drag and focus; "always" keeps it visible. |
| `disabled` | boolean | `false` | Thumbs and range turn text-disabled-300. |
| `onChange` | (n \| [n, n]) => void | — |  |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
