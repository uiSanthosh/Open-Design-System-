Vertical tabs with a bg-weak-50 active row and a check chip.

## Use
- Use in settings sidebars.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `items` | {value, label, icon?}[] | `[]` |  |
| `value / defaultValue` | string | `first` |  |
| `onChange` | (value) => void | — |  |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
