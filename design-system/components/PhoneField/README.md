A phone input with a country code on the left. The number is grouped as you type for that country, and a pasted number that starts with + picks the country. onChange gives the E.164 value, such as +919876543210, and details with country, national digits and valid.

## Use
- Store the E.164 value. Show the grouped value.
- Use valid to check length, then verify by SMS if it matters.

## Avoid
- Do not guess the country from the language.
- Do not reject spaces or dashes when pasting.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `value / defaultValue` | string (E.164) | — | For example "+919876543210". |
| `onChange` | (e164, details) => void | — | details: { country, dial, national, valid }. |
| `defaultCountry` | string | `"IN"` | ISO code of the starting country. |
| `size / hasError / disabled` | — | `"medium"` | Same as Input. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
