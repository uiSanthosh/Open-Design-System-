A single-line text field. The wrapper draws the border so affixes can share it.

## Use
- Pair with Label above and Hint below (6px gaps).
- Placeholder uses text-soft-400; it is a hint, not a label.

## Avoid
- Do not use the placeholder as the only label.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `size` | "medium" \| "small" \| "xsmall" | `"medium"` | 40 / 36 / 32px. |
| `hasError` | boolean | `false` | error-base border and error focus ring. |
| `leadingIcon / trailingIcon` | icon name | — | Icon color follows placeholder state. |
| `prefix / suffix` | node | — | Bordered affix cells outside the field. |
| `inlinePrefix / inlineSuffix` | node | — | Text inside the field. |
| `type` | string | `"text"` | "password" adds a reveal button. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
