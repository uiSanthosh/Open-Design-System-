A row of joined stroke buttons that share borders. Use it for a small set of related actions or view switches.

## Use
- Keep to 2 to 5 items with short labels.
- Provide icons or text, not both, unless every item has both.

## Avoid
- Do not use it as navigation; use tabs or a segmented control.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `size` | "small" \| "xsmall" \| "xxsmall" | `"small"` | 36 / 32 / 28px tall. |
| `items` | {label, icon?, value?, disabled?, "aria-label"?}[] | `[]` | Buttons in order. Icon-only items need an aria-label. |
| `value / onChange` | string | — | Optional pressed state (aria-pressed); the pressed item inverts to bg-strong-950. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
