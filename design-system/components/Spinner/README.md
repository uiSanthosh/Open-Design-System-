A small ring that spins while something loads. Use it inside a Button or next to a label. It is announced as "Loading" to screen readers. With reduce motion on, it turns slower.

## Use
- Use Button loading instead of placing a Spinner by hand.
- Use Skeleton for page areas that load and Spinner for short actions.

## Avoid
- Do not show a Spinner for less than half a second.
- Do not use it for progress you can measure. Use ProgressBar.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `size` | number | `20` | Diameter in px. |
| `color` | "primary" \| "gray" \| "white" \| "current" | `"primary"` | current takes the text color of the parent. |
| `label` | string | `"Loading"` | Spoken text. |
| `decorative` | boolean | `false` | Hide it from screen readers when the parent already says it is busy. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
