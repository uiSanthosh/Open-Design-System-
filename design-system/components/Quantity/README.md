A small pill with minus, a number and plus. The number can also be typed. When onRemove is set, the minus button becomes a trash button at the lowest value, so the last click removes the item.

## Use
- Use it for cart lines and ticket counts.
- Use onRemove in carts so there is no separate delete button.

## Avoid
- Do not use it for values with decimals. Use NumberField.
- Do not set a max without telling people why they stopped.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `value / defaultValue` | number | `1` | Current count. |
| `onChange` | (number) => void | — | Runs on every change. |
| `min / max / step` | number | `1 / 99 / 1` | Limits. |
| `onRemove` | () => void | — | Turns minus into a trash button at the lowest value. |
| `size` | "medium" \| "small" | `"medium"` | 40 / 32px. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
