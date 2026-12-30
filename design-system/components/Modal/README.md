A centered dialog on a blurred scrim with a 20px radius. Pass inline to render only the panel. Open and close fade and zoom (95%), Esc closes, and focus stays inside while it is open.

## Use
- Primary action on the right; cancel to its left.
- Use type for confirmations: error for delete, warning for risky actions.
- Put a Checkbox, Switch or helper text in footerStart.

## Avoid
- Do not nest modals.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `open` | boolean | `true` | Controlled open state. With a trigger the default is closed. |
| `defaultOpen` | boolean | `false` | Initial state when a trigger is used. |
| `onOpenChange` | (open: boolean) => void | — |  |
| `trigger` | node | — | Element that opens the modal. |
| `inline` | boolean | `false` | Panel without the scrim. |
| `type` | "error" \| "warning" \| "information" \| "success" | — | Colors the header icon; picks a default icon. |
| `align` | "left" \| "center" | `"left"` | Header, body and footer alignment. |
| `icon` | icon name | — | 40px circle in the header. |
| `title / description` | string | — |  |
| `footer` | node | — | Actions, aligned to the right. |
| `footerStart` | node | — | Left footer slot: a Checkbox, a Switch or helper text. |
| `showClose` | boolean | `true` | Top-right close button. |
| `onClose` | () => void | — |  |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
