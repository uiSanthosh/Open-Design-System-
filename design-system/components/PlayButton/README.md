A round play and pause toggle for audio and video. Three looks (filled, stroke, primary) and three sizes. Pass progress (0 to 100) to draw a ring that fills as the media plays. The aria-label changes between Play and Pause.

## Use
- Connect playing to your media element. Keep progress in sync with it.
- Use large in a hero player and small in a list row.

## Avoid
- Do not use it as a generic start button for tasks. Use Button.
- Do not remove the label. It is the only text screen readers get.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `playing / defaultPlaying` | boolean | `false` | Controlled or starting state. |
| `onChange` | (playing) => void | — | Runs when you press it. |
| `progress` | number | — | 0 to 100. Draws the ring. |
| `size` | "small" \| "medium" \| "large" | `"medium"` | 32, 40 or 56px. |
| `mode` | "filled" \| "stroke" \| "primary" | `"filled"` | Look. |
| `playLabel / pauseLabel` | string | `"Play" / "Pause"` | Accessible names. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
