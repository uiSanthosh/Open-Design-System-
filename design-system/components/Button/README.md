The main action control. Pick a variant for intent and a mode for emphasis.

## Use
- One filled primary button per view; use neutral filled for the next most important action.
- Use stroke for secondary actions, lighter for tertiary and ghost inside toolbars and tables.
- Use error only for destructive confirmation.
- Text is always `label-sm` (14/20, 500). Provide a verb-first label.

## Avoid
- Do not stack two filled buttons side by side.
- Do not change radius per button; sizes already set it.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `variant` | "primary" \| "neutral" \| "error" | `"primary"` | Intent: brand blue, inverted neutral, or destructive. |
| `mode` | "filled" \| "stroke" \| "lighter" \| "ghost" | `"filled"` | Emphasis from loudest (filled) to quietest (ghost). |
| `size` | "medium" \| "small" \| "xsmall" \| "xxsmall" | `"medium"` | 40 / 36 / 32 / 28px tall; medium has a 10px radius, the rest 8px. |
| `leadingIcon / trailingIcon` | icon name | — | Remix icon name; sized 20px with -4px side margin. |
| `loading` | boolean | `false` | Shows a Spinner in place of the leading icon, blocks clicks and sets aria-busy. The button keeps its size and focus. |
| `disabled` | boolean | `false` | Flat bg-weak-50 fill, text-disabled-300 text, no ring. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
