A number input with a unit picker on the right, for weight, size, time and similar values. It uses the browser select, so it works well with a keyboard and on phones. onChange gives { amount, unit, number }.

## Use
- Keep the unit list short.
- Convert on the server. Store the unit with the number.

## Avoid
- Do not change the number when the unit changes unless you say so on screen.
- Do not use it for money. Use an input with a prefix.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `units` | (string \| {value,label})[] | `["kg","lb"]` | The choices. |
| `value / defaultValue` | { amount, unit } | — | amount is a string so that "1." can be typed. |
| `onChange` | ({ amount, unit, number }) => void | — | number is null when empty. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
