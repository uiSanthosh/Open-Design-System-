A 20px radio. Checked shows a 4px primary ring around a white center. Labels support the same sublabel, badge, description and action as Checkbox.

## Use
- Group 2 to 5 options; preselect the safest default.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `name / value` | string | — | Group via the same name. |
| `checked / defaultChecked` | boolean | — |  |
| `label` | node | — |  |
| `sublabel / badge` | string | — | Same as Checkbox. |
| `description / action` | node | — |  |
| `disabled` | boolean | `false` | Soft background; checked and disabled keeps the soft ring. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
