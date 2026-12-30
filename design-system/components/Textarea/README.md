A multiline field. The default frames the textarea with a footer counter and a resize handle; simple is a bare field.

## Use
- Show a counter when there is a real limit.
- Use max (soft) when you want to warn instead of block.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `simple` | boolean | `false` | Bare field, 112px min height. |
| `resizable` | boolean | `false` | Simple only: lets the user drag the field taller. |
| `maxLength` | number | — | Hard limit. Shows n/max in the footer. |
| `max` | number | — | Soft limit. The user can type past it; the counter and border turn error. |
| `hasError` | boolean | `false` |  |
| `disabled` | boolean | `false` | Counter turns text-disabled-300. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
