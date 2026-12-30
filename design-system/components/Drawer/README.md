A 400px panel that slides in from the right (200ms) over a blurred scrim that fades. Esc closes, and focus stays inside while it is open.

## Use
- Use for detail views and edit forms.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `open` | boolean | `true` | Controlled open state. With a trigger the default is closed. |
| `defaultOpen` | boolean | `false` | Initial state when a trigger is used. |
| `onOpenChange` | (open: boolean) => void | — |  |
| `trigger` | node | — | Element that opens the drawer. |
| `inline` | boolean | `false` |  |
| `title` | string | — |  |
| `footer` | node | — | Equal-width buttons. |
| `showCloseButton` | boolean | `true` | Ghost close button in the header. |
| `onClose` | () => void | — |  |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
