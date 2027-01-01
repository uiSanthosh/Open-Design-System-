A button that cycles through not sorted, ascending and descending. The icon shows the current direction, and the aria-label says it in words ("Price: ascending"). Set allowNone to false to skip the not sorted step.

## Use
- Use one per sortable column or one for a list with a field picker.
- Sort the data yourself in onChange.

## Avoid
- Do not show two sort buttons as active at once unless you support multi sort.
- Do not use it to mean filter.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `direction / defaultDirection` | "none" \| "asc" \| "desc" | `"none"` | Controlled or starting state. |
| `onChange` | (direction) => void | — | Runs with the new direction. |
| `label` | string | `"Sort"` | Button text and the start of the aria-label. |
| `allowNone` | boolean | `true` | Include the not sorted step in the cycle. |
| `variant / mode / size` | Button props | `"neutral" / "stroke" / "small"` | Same values as Button. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
