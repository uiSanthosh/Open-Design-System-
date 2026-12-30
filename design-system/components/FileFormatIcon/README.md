A file icon with a folded corner and a colored label that shows the format. Used in upload lists.

## Use
- Pick the color by file family, for example red for PDF and blue for DOC.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `format` | string | `"PDF"` | Label text; 4 letters shrink the type. |
| `size` | "medium" \| "small" | `"medium"` | 40 / 32px. |
| `color` | "red" \| "orange" \| "yellow" \| "green" \| "sky" \| "blue" \| "purple" \| "pink" \| "gray" | `"gray"` | Maps to the 500 step of each palette. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
