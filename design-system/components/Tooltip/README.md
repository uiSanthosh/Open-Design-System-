A small hint on hover or focus. Shown here pinned open.

## Use
- Use for icon-only controls; keep text under 8 words.

## Avoid
- Never place essential info only in a tooltip.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `content` | node | — |  |
| `size` | "xsmall" \| "small" \| "medium" | `"small"` | xsmall is 12px text, small 14px, medium 14px 500 in a 12px-radius card. |
| `variant` | "dark" \| "light" | `"dark"` |  |
| `label` | string | `"Popover"` | Accessible name for the panel dialog. |
| `side` | "top" \| "bottom" \| "left" \| "right" | `"top"` |  |
| `open` | boolean | — | Forces visible. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
