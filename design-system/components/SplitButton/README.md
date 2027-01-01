A button joined to a small arrow that opens a menu. The main part runs the default action. The arrow opens more choices, built with the same Dropdown, so menu items can have icons, shortcuts and destructive styling. It uses the same variants as Button.

## Use
- Make the main action the one people use most.
- Keep the menu to 2 to 6 choices.

## Avoid
- Do not put the same action in the main button and the menu.
- Do not use it when there is only one action.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `children` | node | — | Main button label. |
| `items` | Dropdown items | `[]` | Menu items: label, icon, shortcut, disabled, divider. |
| `onClick` | () => void | — | Runs for the main button. |
| `onSelect` | (item) => void | — | Runs when a menu item is picked. |
| `variant / mode / size` | Button props | `"primary" / "filled" / "medium"` | Same values as Button. |
| `loading / disabled` | boolean | `false` | Blocks both parts. |
| `menuLabel` | string | `"More options"` | aria-label of the arrow. |
| `align / menuWidth` | "start" \| "end" / number | `"end" / 220` | Menu position and width. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
