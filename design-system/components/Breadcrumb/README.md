A path of links; the last item is the current page. Links are sub-600 and turn strong with an underline on hover.

## Use
- Truncate long middle segments rather than the last.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `items` | {label, href?, icon?}[] | `[]` | Items without href render as text. |
| `separator` | icon name \| "slash" \| "dot" | `"arrow-right-s-line"` |  |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
