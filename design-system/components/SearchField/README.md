A search input with a magnifier, a clear button that shows when there is text, and an optional shortcut hint. Enter runs onSearch. Escape clears the text. Set loading while results are coming.

## Use
- Search on Enter for slow or paid queries. Search as you type for fast local lists.
- Give it an aria-label when there is no visible label.

## Avoid
- Do not clear the text on blur.
- Do not use it for filters that are not text.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `onSearch` | (value) => void | — | Runs on Enter. |
| `onClear` | () => void | — | Runs after the clear button or Escape. |
| `loading` | boolean | `false` | Swaps the icon for a spinner and sets aria-busy. |
| `shortcut` | string | — | A hint such as "⌘K". It is decoration only. Bind the key yourself. |
| `value / defaultValue / onChange` | string / event | — | Works like a normal input. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
