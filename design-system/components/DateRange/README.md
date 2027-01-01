A field that opens a two-month style range calendar with shortcuts such as Last 7 days. Pick a start and an end day and it closes. The value is { from, to } with Date objects. Escape closes it and puts focus back on the field.

## Use
- Use presets for reports. People usually want the last week or month.
- Show the chosen range as text in the field.

## Avoid
- Do not use it for one date. Use Datepicker.
- Do not allow a range that the data cannot fill. Use min and max.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `value / defaultValue` | { from, to } \| null | `null` | Dates. |
| `onChange` | ({ from, to } \| null) => void | — | to is empty while the range is half picked. |
| `presets` | {label, range}[] \| false | `4 presets` | Shortcuts on the left. false hides them. |
| `min / max` | Date | — | Days outside are disabled. |
| `locale` | string | `"en-US"` | Used for the text in the field. |
| `defaultOpen` | boolean | `false` | Starts open. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
