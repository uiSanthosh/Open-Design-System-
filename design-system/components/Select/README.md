A dropdown select with a check on the chosen item. The list scrolls after 196px and the menu is at most 320px wide.

## Use
- Use for 5+ options; use Radio for fewer.
- Keyboard: ArrowUp/Down move, Enter or Space select, Esc closes, Home/End jump.
- Put compactForInput in the prefix or suffix of an Input.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `options` | {value, label, icon?, disabled?} \| {type:"group", label} \| {type:"separator"} | `[]` | Groups and separators are not selectable. |
| `value / defaultValue` | string | — |  |
| `placeholder` | string | `"Select…"` |  |
| `variant` | "default" \| "compact" \| "compactForInput" \| "inline" | `"default"` | compactForInput has no ring or radius, to sit inside an Input; inline is a 20px text trigger. |
| `size` | "medium" \| "small" \| "xsmall" | `"medium"` | 40 / 36 / 32px. |
| `hasError / disabled` | boolean | `false` | Error uses the error-base ring and sets aria-invalid on the trigger. |
| `id / name` | string | — | id goes on the trigger so a Label can point at it. name adds a hidden input so the value posts with a form. |
| `aria-label / aria-labelledby / aria-describedby` | string | — | Name and describe the trigger. With none of them, the trigger is named by its visible text. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
