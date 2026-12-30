A premium button with an inner top highlight and a 1px outline shadow. Use sparingly for a hero action.

## Use
- Limit to one fancy button per screen.

## Avoid
- Do not combine with filled Button primary in the same toolbar.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `variant` | "neutral" \| "primary" \| "destructive" \| "basic" | `"neutral"` | basic is the white stroke version. |
| `size` | "medium" \| "small" \| "xsmall" | `"medium"` | 40 / 36 / 32px. |
| `leadingIcon / trailingIcon` | icon name | — |  |
| `loading` | boolean | `false` | Shows a Spinner and blocks clicks. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
