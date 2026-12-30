A menu of actions on a 16px-radius surface with shadow-regular-md. Items can carry icons, flags, avatars, badges, sublabels, shortcuts, a check, a radio dot or a toggle, and can open a sub menu. Arrow keys move, Esc closes.

## Use
- Group with headings and dividers; put destructive items last.
- Use inset to line up items that have no leading icon.
- Checkbox, radio and toggle items keep the menu open; plain items close it.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `trigger` | node | — | Clickable trigger. |
| `items` | {label, icon?, flag?, leading?, sublabel?, badge?, shortcut?, type?, toggle?, checked?, group?, items?, inset?, destructive?, disabled?, heading?, divider?, onSelect?}[] | `[]` | type is checkbox or radio; toggle shows a switch; items opens a sub menu. |
| `defaultOpen` | boolean | `false` |  |
| `open` | boolean | — | Controlled open state. |
| `onOpenChange` | (open: boolean) => void | — |  |
| `onSelect` | (item: any) => void | — | Called when an item is chosen. |
| `side` | "bottom" \| "top" \| "left" \| "right" | `"bottom"` |  |
| `align` | "start" \| "center" \| "end" | `"start"` |  |
| `sideOffset` | number | `8` | Gap to the trigger in px. |
| `width` | number | `300` |  |
| `inline` | boolean | `false` | Panel only. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
