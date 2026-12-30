A month grid for picking a date or a range; the selected day fills primary-base and range days are tinted primary-alpha-10.

## Use
- Weeks start on Monday.
- In range mode the first click sets the start, the second sets the end; a click before the start restarts.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `mode` | "single" \| "range" | `"single"` | Range value is {from, to}. |
| `value / defaultValue` | Date \| {from, to?} | — |  |
| `onChange` | (Date \| {from, to?}) => void | — |  |
| `month` | Date | `selection or today` | Initial month. |
| `min / max` | Date | — | Days outside are disabled. |
| `disabledDates` | Date[] \| (Date) => boolean | — | Individual disabled days. |
| `showOutsideDays` | boolean | `true` | Show days of the next and previous month. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
