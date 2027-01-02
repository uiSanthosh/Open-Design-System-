A time of day in parts: hour, minute and AM or PM. The value is always a 24 hour text such as "14:30", or "" when not complete. Type digits and focus moves on. Press A or P on the AM/PM button to set it.

## Use
- Match the hour format people use where they live.
- Use minuteStep={15} for bookings.

## Avoid
- Do not store the AM/PM text. Store the 24 hour value.
- Do not use it for lengths of time. Use DurationField.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `value / defaultValue` | "HH:MM" | — | 24 hour text. |
| `onChange` | ("HH:MM" \| "") => void | — | Empty while the time is not complete. |
| `hour12` | boolean | `true` | Set false for a 24 hour clock. |
| `minuteStep` | number | `1` | Step for Up and Down on minutes. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
