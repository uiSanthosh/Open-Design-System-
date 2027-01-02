A button that copies text to the clipboard. The icon and label change to a check and "Copied" for two seconds, and a screen reader hears the same message. It falls back to an older copy method if the clipboard API is blocked.

## Use
- Put it next to the thing that gets copied: a code, a link, an API key.
- Keep the label short. Use iconOnly inside tight rows like a code block header.

## Avoid
- Do not copy secrets without telling people what was copied.
- Do not hide the Copied message for less than a second.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `value` | string \| () => string | `""` | The text to copy. A function is called at click time. |
| `label / copiedLabel` | string | `"Copy" / "Copied"` | Text before and after copying. |
| `iconOnly` | boolean | `false` | Square button. The label becomes the aria-label. |
| `timeout` | number | `2000` | Milliseconds to show the Copied state. |
| `onCopy` | (value) => void | — | Runs after a successful copy. |
| `variant / mode / size` | Button props | `"neutral" / "stroke" / "small"` | Same values as Button. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
