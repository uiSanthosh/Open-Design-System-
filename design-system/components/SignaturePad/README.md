A pad to draw a signature with a mouse, finger or pen. Undo removes the last stroke and Clear removes all. The Type tab turns a typed name into a script style signature, so people who cannot draw can still sign. onChange gives a PNG data URL (transparent background) or null.

## Use
- Keep the Type tab on. It is the keyboard and accessible way to sign.
- Tell people what the signature is for, right above the pad.

## Avoid
- Do not treat the image as proof on its own. Store who, when and what was signed.
- Do not make the pad smaller than 120px tall.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `onChange` | (dataUrl \| null, { type, text }) => void | — | type is "drawn" or "typed". |
| `height` | number | `160` | Pad height in pixels. The width fills the space. |
| `allowType` | boolean | `true` | Shows the Draw and Type tabs. |
| `strokeWidth` | number | `2.4` | Pen width. |
| `placeholder` | string | `"Sign here"` | Text shown while empty. |
| `disabled / hasError` | boolean | `false` |  |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
