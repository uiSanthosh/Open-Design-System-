A switch between 2 to 4 views with an animated white pill on bg-weak-50.

## Use
- Use for view modes, not page navigation.
- Arrow keys move between options; Home and End jump.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `items` | {value, label, icon?, disabled?}[] | `[]` |  |
| `value / defaultValue` | string | `first` |  |
| `onChange` | (value) => void | — |  |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
