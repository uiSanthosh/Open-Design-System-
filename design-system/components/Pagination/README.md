Page controls with ellipses.

## Use
- Highlight the current page with a 1px stroke-soft-200 ring.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `total` | number | `10` |  |
| `page / defaultPage` | number | `1` |  |
| `variant` | "basic" \| "rounded" \| "group" | `"basic"` |  |
| `onChange` | (n) => void | — |  |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
