A text input joined to a list. Typing filters the list, Up and Down move, Enter picks, Escape closes. Options can have an icon and a description. With allowCustom, a value that is not in the list can be kept. It follows the ARIA combobox pattern, so screen readers hear the count and the highlighted option.

## Use
- Use it when there are more than about 7 choices. Below that use Select.
- Use description for the second line, such as an email or a path.

## Avoid
- Do not use it when people must pick from a fixed short list. Use Select.
- Do not start a server search for every key press without a pause.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `options` | { value, label, description?, icon?, disabled? }[] | `[]` | The choices. |
| `value / defaultValue` | string \| null | `null` | Chosen value. |
| `onChange` | (value, option) => void | — | option is null for a custom value or a clear. |
| `onInputChange` | (text) => void | — | Use it to load options from a server. |
| `allowCustom` | boolean | `false` | Keep text that is not in the list. |
| `loading` | boolean | `false` | Spinner and "Loading…". |
| `filter` | (option, text) => boolean | `contains` | Your own matching. |
| `emptyText / clearable / defaultOpen` | — | `"No results" / true / false` |  |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
