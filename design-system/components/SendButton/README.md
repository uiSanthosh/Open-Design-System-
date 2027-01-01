A button for sending a message or a form. It shows a send icon, then a spinner with "Sending…", then a check with "Sent". Return a promise from onSend and the states follow it. If the promise fails, it goes back to idle so the person can try again.

## Use
- Show the error in your own UI when onSend fails. The button only resets.
- Disable it while the form is empty or invalid.

## Avoid
- Do not let it send twice. It already blocks clicks while sending.
- Do not leave it in the Sent state forever in a form people reuse.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `onSend` | () => void \| Promise | — | Runs on click. |
| `status / defaultStatus` | "idle" \| "sending" \| "sent" | `"idle"` | Control the state yourself. |
| `label / sendingLabel / sentLabel` | string | `"Send" / "Sending" / "Sent"` | Text for each state. |
| `resetAfter` | number | `2000` | Milliseconds before Sent returns to idle. 0 keeps it. |
| `variant / mode / size / disabled` | Button props | `"primary" / "filled" / "medium"` | Same values as Button. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
