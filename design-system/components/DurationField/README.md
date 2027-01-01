A length of time in separate parts. Type two digits and focus moves on. Up and Down change a part, Left and Right move between parts. The value is a number of seconds, or null when empty.

## Use
- Use ["m","s"] for short things like a timer or a track length.
- Store seconds. Format on display.

## Avoid
- Do not use it for clock times. Use TimeField.
- Do not allow 75 in minutes. The field stops at 59.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `value / defaultValue` | number (seconds) \| null | — | Total seconds. |
| `onChange` | (seconds \| null) => void | — | Runs on every change. |
| `units` | ("h" \| "m" \| "s")[] | `["h","m","s"]` | Which parts to show, for example ["m","s"]. |
| `maxHours` | number | `99` | Largest value of the first part. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
