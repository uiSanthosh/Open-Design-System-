A mute button, a slider and the percent. The icon shows mute, low or high. Muting keeps the level, so unmuting brings it back. Dragging up while muted unmutes. Press M while it is focused to toggle mute.

## Use
- Use it for audio and video players.
- Remember the last volume between visits.

## Avoid
- Do not reset the volume when muting.
- Do not use it for values that are not sound. Use Slider.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `value / defaultValue` | number (0 to 100) | `70` | Volume. |
| `onChange` | (number) => void | — | Runs while dragging. |
| `muted / defaultMuted` | boolean | `false` | Mute state. |
| `onMutedChange` | (boolean) => void | — | Runs when mute changes. |
| `step` | number | `5` | Arrow key step. |
| `showValue` | boolean | `true` | Shows the percent. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
