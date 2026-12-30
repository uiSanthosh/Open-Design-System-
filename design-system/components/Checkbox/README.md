A 20px checkbox with a 16px box. Primary fill when checked. Labels can carry a sublabel, a badge, a description and an action.

## Use
- Use a label so the whole row is clickable.
- Hover is bg-sub-300, focus is primary-base, checked hover is primary-darker.

## Avoid
- Do not use for mutually exclusive choices; use Radio.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `checked / defaultChecked` | boolean | — |  |
| `indeterminate` | boolean | `false` | Dash instead of check. |
| `label` | node | — | Wraps the box in a label row. |
| `sublabel` | string | — | Shown as (sublabel) in text-sub-600. |
| `badge` | string | — | Small blue badge, for example NEW. |
| `description` | node | — | Helper text under the label. |
| `action` | node | — | Usually a LinkButton under the description. |
| `disabled` | boolean | `false` | Soft background; checked and disabled keeps the soft fill. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
