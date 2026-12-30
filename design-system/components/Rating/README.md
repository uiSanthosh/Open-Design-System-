A row of 20px stars. Filled stars use yellow-500; empty stars use stroke-sub-300.

## Use
- Pair with the numeric score for assistive tech.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `value` | number | `0` | Supports fractions. |
| `max` | number | `5` |  |
| `onChange` | (n) => void | — | Makes it interactive. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
