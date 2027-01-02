A field that records a keyboard shortcut. Click it (or press Enter), then press the keys. Escape cancels and Backspace clears. It needs a modifier key, unless you set allowSingle, and it refuses shortcuts you list in reserved. The value is a text such as "Meta+Shift+K" and is shown with ⌘ ⇧ ⌥ ⌃ on Mac.

## Use
- Show what the shortcut does in the label next to the field.
- Use reserved to stop two commands from sharing a shortcut.

## Avoid
- Do not allow single letters. They break typing.
- Do not use it on a page where the browser needs that key.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `value / defaultValue` | string | `""` | For example "Ctrl+Shift+K". |
| `onChange` | (string) => void | — | Runs when a new shortcut is recorded or cleared. |
| `platform` | "auto" \| "mac" \| "windows" | `"auto"` | Which key names to show. |
| `allowSingle` | boolean | `false` | Allow a key with no modifier (F1 to F12 are always allowed). |
| `reserved` | { [combo]: label } | — | Combos that are taken, with the name of the command. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
