A small button for taking back an action. Pass seconds and a ring counts down the time left. The countdown pauses while the pointer or keyboard focus is on the button, so nobody loses the chance while reading. When time runs out, onExpire runs. Add hotkey to also listen for Ctrl or Cmd + Z.

## Use
- Show it next to the message that says what just happened: "Conversation archived".
- Give at least 5 seconds.

## Avoid
- Do not use it for actions that cannot really be undone.
- Do not remove the button the moment time ends without saying the action is final.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `onUndo` | () => void | — | Runs on click or on the hotkey. |
| `seconds` | number | — | Shows the countdown ring and calls onExpire after this time. |
| `onExpire` | () => void | — | Runs when time runs out. |
| `label` | string | `"Undo"` | Button text. |
| `shortcut` | string | — | Shows a key hint, for example "⌘Z". Display only. |
| `hotkey` | boolean | `false` | Listen for Ctrl or Cmd + Z. |
| `variant / mode / size` | Button props | `"neutral" / "ghost" / "small"` | Same values as Button. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
