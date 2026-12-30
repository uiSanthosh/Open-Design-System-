Inline message for the state of a page or form. Status sets color and glyph.

## Use
- Use light or lighter for in-page messages; filled for urgent ones.

## Avoid
- Do not use alerts for transient feedback; use Toast.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `variant` | "filled" \| "light" \| "lighter" \| "stroke" | `"filled"` | Stroke adds shadow-regular-md and a stroke-soft-200 ring. |
| `status` | "error" \| "warning" \| "success" \| "information" \| "feature" | `"feature"` | feature uses the neutral faded token. |
| `size` | "xsmall" \| "small" \| "large" | `"small"` | 8 / 8 / 12px radius; large supports title and actions. |
| `title` | string | — | Large only. |
| `actions` | node | — | Large only; LinkButtons. |
| `onClose` | () => void | — |  |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
