A 24px chip for filters and selections, optionally dismissible.

## Use
- Use for user-applied filters.

## Avoid
- Do not use for status; use StatusBadge or Badge.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `variant` | "stroke" \| "gray" | `"stroke"` |  |
| `icon` | icon name | — |  |
| `onDismiss` | () => void | — | Shows the x button. |
| `disabled` | boolean | `false` |  |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
