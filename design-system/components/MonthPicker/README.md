A field that opens a grid of twelve months with year arrows. The value is a text such as "2027-03". Arrow keys move across the grid, Enter picks, and Escape closes. min and max use the same text format.

## Use
- Use it for billing periods, reports and card expiry.
- Store the text. It sorts correctly.

## Avoid
- Do not use it when the day matters. Use Datepicker.
- Do not hide the year. People need it.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `value / defaultValue` | "YYYY-MM" \| null | `null` | Chosen month. |
| `onChange` | ("YYYY-MM") => void | — | Runs when a month is picked. |
| `min / max` | "YYYY-MM" | — | Months outside are disabled. |
| `defaultOpen` | boolean | `false` | Starts open. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
