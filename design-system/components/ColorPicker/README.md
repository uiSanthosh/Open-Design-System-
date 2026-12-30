A saturation/brightness area, hue slider, hex field and swatches.

## Use
- Offer brand swatches first.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `value / defaultValue` | hex string | `"#335cff"` |  |
| `onChange` | (hex) => void | — |  |
| `swatches` | string[] | `10 palette colors` |  |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
