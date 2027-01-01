A slider that confirms an action when you drag the handle to the end. Let go before the end and it slides back. It has a keyboard path: arrow keys move it, and Enter or Space confirms at once. It is a slider to screen readers, with the percent as its value.

## Use
- Use it for payments, transfers and other actions on touch screens where a mis-tap is costly.
- Keep the label an action: "Slide to pay".

## Avoid
- Do not use it on desktop-only pages where a confirm dialog is easier.
- Do not rely on drag alone. Keep the keyboard path.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `onConfirm` | () => void | — | Runs when the handle reaches the end. |
| `label / confirmedLabel` | string | `"Slide to confirm" / "Confirmed"` | Track text. The label is also the aria-label. |
| `threshold` | number | `0.92` | How far (0 to 1) counts as the end when you let go. |
| `resetAfter` | number | `0` | Milliseconds before it slides back after confirming. 0 keeps it. |
| `variant` | "primary" \| "error" \| "neutral" | `"primary"` | Handle color. |
| `disabled` | boolean | `false` | Blocks dragging. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
