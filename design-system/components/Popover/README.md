A floating panel with an 11px arrow, 20px padding and a 16px radius. Without a trigger it renders as a static panel; with a trigger it opens on click, flips when there is no room, and closes with Esc or an outside click.

## Use
- Use for richer content than a tooltip; keep it dismissible.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `trigger` | node | — | Element that opens the popover. Leave out for a static panel. |
| `open` | boolean | — | Controlled open state. |
| `defaultOpen` | boolean | `false` |  |
| `onOpenChange` | (open: boolean) => void | — |  |
| `side` | "top" \| "bottom" \| "left" \| "right" | `"top"` | Side of the trigger where the panel appears; the arrow points back at it. |
| `align` | "start" \| "center" \| "end" | `"center"` |  |
| `sideOffset` | number | `12` | Gap to the trigger in px. |
| `showArrow` | boolean | `true` | arrow is an older alias. |
| `unstyled` | boolean | `false` | Removes the panel surface. |
| `onClose` | () => void | — | Shows a close button, top right. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
