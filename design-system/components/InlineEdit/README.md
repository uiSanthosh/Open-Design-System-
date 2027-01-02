Text that turns into an input when you click it. Enter saves, Escape cancels, and leaving the field saves too. onSave can return a promise: the field waits, shows a spinner on Save, and shows the error if it fails. Use multiline for longer text (Ctrl or ⌘ + Enter saves).

## Use
- Use it for titles and names that are edited now and then.
- Show a pencil on hover so it looks editable.

## Avoid
- Do not use it for forms with many fields. Use normal inputs and one Save button.
- Do not lose the text when saving fails.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `value / defaultValue` | string | `""` | The saved text. |
| `onSave` | (text) => void \| Promise | — | Throw an Error to show its message. |
| `onCancel` | () => void | — | Runs when editing is cancelled. |
| `validate` | (text) => string \| undefined | — | Return a message to block saving. |
| `multiline` | boolean | `false` | Textarea. |
| `saveOnBlur` | boolean | `true` | When false, leaving the field cancels. |
| `placeholder / readOnly / disabled` | — | `"Click to add"` |  |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
