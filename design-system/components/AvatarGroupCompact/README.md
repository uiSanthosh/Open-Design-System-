A pill that holds a tight avatar stack and a count, for dense rows.

## Use
- Use in table cells and card headers.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `avatars` | {initials?, src?, color?}[] | `[]` |  |
| `size` | number | `24` | Avatar size; text scales with it. |
| `max` | number | `3` |  |
| `total` | number | `avatars.length` | Real total when only a sample is passed. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
