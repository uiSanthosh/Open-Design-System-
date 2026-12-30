A dashed drop zone with a Browse File action.

## Use
- State accepted formats and the size limit in the description.
- Hover and drag-over both use bg-weak-50.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `title / description` | string | — | Copy. |
| `accept / multiple` | string / boolean | — | Passed to the file input. |
| `disabled` | boolean | `false` | Weak background; text turns disabled. |
| `onFiles` | (File[]) => void | — |  |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
