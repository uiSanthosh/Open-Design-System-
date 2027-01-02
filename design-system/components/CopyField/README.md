A read-only field with a Copy button inside. Clicking the field selects the text. Use masked for secrets such as API keys: the value is hidden until the eye button is pressed, and Copy still copies the real value.

## Use
- Use it for links, invite codes, API keys and IDs.
- Keep the value on one line. It scrolls inside the field when long.

## Avoid
- Do not use it for values people need to edit.
- Do not show a live secret without masked.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `value` | string | `""` | The text shown and copied. |
| `masked` | boolean | `false` | Hides the value and adds a show/hide button. |
| `copyLabel / copiedLabel` | string | `"Copy" / "Copied"` | Button text before and after. |
| `onCopy` | (value) => void | — | Runs after a successful copy. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
