Segmented boxes for an OTP or PIN; moves focus as digits are typed and accepts a pasted code.

## Use
- Paste fills all boxes from the focused one.
- ArrowLeft and ArrowRight move between boxes; Backspace on an empty box goes back.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `length` | number | `6` |  |
| `value / defaultValue` | string | — |  |
| `square` | boolean | `false` | Square slots (1:1) instead of 64px tall. |
| `hasError / disabled` | boolean | `false` |  |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
