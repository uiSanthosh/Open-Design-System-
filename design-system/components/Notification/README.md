A larger toast-style card with title, description and actions.

## Use
- Stack from the bottom right with 20px gaps.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `status` | Alert status | `"information"` |  |
| `title` | string | — |  |
| `actions` | node | — | LinkButtons. |
| `onClose` | () => void | — |  |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
