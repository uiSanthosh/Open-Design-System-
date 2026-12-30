A tiny icon-only button for dismiss, expand and inline actions.

## Use
- Always pass `aria-label`; there is no visible text.
- On focus-visible it inverts to bg-strong-950 so keyboard users can see it.

## Avoid
- Do not use for primary actions; use Button.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `variant` | "stroke" \| "ghost" \| "white" | `"stroke"` | Bordered, transparent, or white with shadow. |
| `size` | "large" \| "medium" | `"large"` | 24px box with a 20px icon, or 20px box with an 18px icon. |
| `fullRadius` | boolean | `false` | Circular instead of 6px radius. |
| `icon` | icon name | `"close-line"` | Glyph. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
