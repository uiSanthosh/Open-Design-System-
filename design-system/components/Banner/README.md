A 44px full-width bar for page-level announcements. Content is centered; the dismiss button sits at the right.

## Use
- Place at the very top of the page, above the header.
- Put at most one LinkButton inside.

## Avoid
- Do not stack banners.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `variant` | "filled" \| "light" \| "lighter" \| "stroke" | `"filled"` |  |
| `status` | "error" \| "warning" \| "success" \| "information" \| "feature" | `"feature"` | feature is neutral (faded). |
| `icon` | icon name | `status icon` | Defaults to the status glyph. |
| `onClose` | () => void | — | Shows the dismiss button. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
