A button that reloads data. The icon spins while the work runs and the button blocks a second click. Return a promise from onRefresh and it handles the spinning for you, or control it with loading.

## Use
- Show when the data was last updated next to it.
- Keep the old data on screen while it refreshes.

## Avoid
- Do not clear the list before the new data arrives.
- Do not start a refresh on a timer and show the spinner every time. It feels noisy.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `onRefresh` | () => void \| Promise | — | Runs on click. A returned promise sets the spinning state. |
| `loading` | boolean | — | Control the spinning state yourself. |
| `label` | string | — | Add text. Without it the button is icon-only and the aria-label is "Refresh". |
| `variant / mode / size` | Button props | `"neutral" / "stroke" / "small"` | Same values as Button. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
