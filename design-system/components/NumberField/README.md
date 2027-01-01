A number input with minus and plus buttons. Arrow keys change the value (Shift makes it ten times bigger), Home and End jump to min and max, and holding a button repeats. The text is checked and rounded when you leave the field or press Enter.

## Use
- Set min and max so the buttons stop at real limits.
- Use a suffix for the unit instead of writing it in the label only.

## Avoid
- Do not use it for codes, phone numbers or IDs. Use text inputs for those.
- Do not use it for small choices like 1 to 5. Use Rating or a Slider.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `value / defaultValue` | number \| null | `null` | null means empty. |
| `onChange` | (number \| null) => void | — | Runs with the checked value. |
| `min / max / step` | number | `— / — / 1` | Limits and the size of one step. |
| `precision` | number | `from step` | Digits after the point. |
| `stepper` | "split" \| "none" | `"split"` | Buttons on both sides, or none. |
| `prefix / suffix` | node | — | Text inside the field, such as $ or kg. |
| `allowEmpty` | boolean | `true` | When false, an empty text goes back to the last value. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
