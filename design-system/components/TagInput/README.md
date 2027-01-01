A field that turns text into tags. Enter or a comma adds one, Backspace on an empty field removes the last one, and pasted lists split into tags. Each tag has its own remove button that names the tag. Pass suggestions for a pick list, validate for your own rules, and max for a limit.

## Use
- Use it for emails, labels and keywords.
- Write validation messages that tell people what to fix.

## Avoid
- Do not use it for long sentences.
- Do not remove a tag without a way to hear it, screen readers are told.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `value / defaultValue` | string[] | `[]` | The tags. |
| `onChange` | (string[]) => void | — | Runs on add and remove. |
| `suggestions` | string[] | `[]` | Shows a list while typing. |
| `validate` | (tag) => true \| string | — | Return true, or a message to show. |
| `max` | number | — | Most tags allowed. |
| `allowDuplicates` | boolean | `false` | Default is no duplicates, ignoring case. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
