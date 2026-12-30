An on/off toggle that applies immediately. Supports the same label, sublabel, badge, description and action slots as Checkbox.

## Use
- Use for settings that take effect instantly; use Checkbox for form submission.
- Hover and focus use bg-sub-300; pressed scales the thumb to 83%.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `checked / defaultChecked` | boolean | — |  |
| `onChange` | (on) => void | — |  |
| `label` | node | — | Wraps the toggle in a label row. |
| `sublabel / badge` | string | — |  |
| `description / action` | node | — |  |
| `disabled` | boolean | `false` | White track with a stroke. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
