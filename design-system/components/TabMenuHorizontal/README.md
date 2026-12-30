Horizontal tabs on a bordered 48px bar with an animated primary underline. When tabs overflow, the bar scrolls and centers the active tab.

## Use
- Keep labels to one or two words.
- Arrow keys move between tabs; the icon turns primary on the active tab.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `items` | {value, label, icon?, badge?, disabled?}[] | `[]` |  |
| `value / defaultValue` | string | `first` |  |
| `onChange` | (value) => void | — |  |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
