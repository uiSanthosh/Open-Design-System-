A 24px status chip with a leading icon or dot.

## Use
- Keep the label as a plain status word.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `variant` | "light" \| "stroke" | `"light"` |  |
| `status` | "completed" \| "pending" \| "failed" \| "disabled" | `"completed"` | success, warning, error, faded. |
| `dot` | boolean | `false` | Dot instead of icon. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
