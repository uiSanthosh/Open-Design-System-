A button that only fires after you press and hold it. A fill sweeps across while you hold. Let go early and it resets. It also works with the keyboard: hold Space or Enter. Use it for actions that are hard to undo, like delete.

## Use
- Say what will happen in the label: "Hold to delete".
- Use 1 to 2 seconds. Shorter feels like a click, longer feels slow.

## Avoid
- Do not use it for routine actions.
- Do not make it the only way to do something. Give a settings page option too where you can.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `duration` | number | `1200` | Milliseconds to hold. |
| `onConfirm` | () => void | — | Runs when the hold finishes. |
| `onCancel` | () => void | — | Runs when the person lets go early. |
| `label / doneLabel` | string | `"Hold to confirm" / "Done"` | Button text. The label is also the aria-label. |
| `resetAfter` | number | `2000` | Milliseconds before the Done state resets. 0 keeps it. |
| `variant` | "primary" \| "error" \| "neutral" | `"primary"` | Use error for deleting. |
| `size / disabled` |  | `"medium"` | Button height and disabled state. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
