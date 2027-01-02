A password input with a show/hide button. Turn on showStrength for a four-step meter that a screen reader also hears, and showRules for a checklist of what is still missing. Strength is judged on length, letter case, numbers and symbols.

## Use
- Show the rules before the person types, not only after an error.
- Use autoComplete="new-password" for sign-up and "current-password" for sign-in.

## Avoid
- Do not block paste. Password managers need it.
- Do not rely on the color of the meter alone. The words carry the meaning.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `showStrength` | boolean | `false` | Four-bar meter and a live text: Weak, Fair, Good, Strong. |
| `showRules` | boolean | `false` | Checklist of rules, each marked done or to do. |
| `minLength` | number | `8` | Shortest length that can pass. |
| `value / defaultValue / onChange` | string / event | — | Works like a normal input. |
| `size / hasError / disabled` | — | `"medium"` | Same as Input. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
