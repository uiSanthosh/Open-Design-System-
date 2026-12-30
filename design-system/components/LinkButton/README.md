A text-only action that underlines on hover. Use it inside copy, alerts and footers.

## Use
- Primary variant for navigation links; gray for tertiary actions.

## Avoid
- Do not use for destructive confirmation; use Button error.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `variant` | "gray" \| "black" \| "primary" \| "error" | `"gray"` | Text color. |
| `size` | "medium" \| "small" | `"medium"` | 14px or 12px. |
| `underline` | boolean | `false` | Always underlined. |
| `href` | string | — | Renders an anchor when set. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
