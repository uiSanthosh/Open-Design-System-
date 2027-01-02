A username input with an @ prefix. It checks the rules as you type, then calls onCheck after a short pause to see if the name is free. The answer shows as an icon and as text that a screen reader reads. Old answers are ignored when the text has changed.

## Use
- Show the rule text before the first mistake.
- Check on the server again when the form is sent. The live check can be out of date.

## Avoid
- Do not call your server on every key press. Keep the pause.
- Do not say "taken" for names that only break a rule.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `onCheck` | (name) => boolean \| Promise<boolean> | — | Return true when the name is free. |
| `debounce` | number | `450` | Milliseconds to wait after typing. |
| `minLength / maxLength` | number | `3 / 20` | Length rules. |
| `pattern` | RegExp | `letters, numbers, _` | Allowed characters. |
| `prefix` | string | `"@"` | Shown before the name. |
| `invalidText` | string | — | Replaces the default rule message. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
