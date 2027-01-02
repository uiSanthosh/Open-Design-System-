A button for file downloads. It moves through idle, downloading and downloaded. Pass href and filename for a direct link, or onDownload (it can return a promise) for your own code. Pass progress (0 to 100) to show a percent and a thin bar.

## Use
- Show progress when you know it. Leave it off when you do not.
- Use the done state to confirm the file is saved.

## Avoid
- Do not fake progress numbers.
- Do not start a second download while one is running. The button already blocks it.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `href / filename` | string | — | Starts a browser download. |
| `onDownload` | () => void \| Promise | — | Runs on click. The button stays in the downloading state until a returned promise finishes. |
| `status / defaultStatus` | "idle" \| "downloading" \| "done" | `"idle"` | Control the state yourself. |
| `progress` | number | — | 0 to 100. Shows a percent and a bar. |
| `label / loadingLabel / doneLabel` | string | `"Download" / "Downloading" / "Downloaded"` | Text for each state. |
| `resetAfter` | number | `2500` | Milliseconds before done returns to idle. 0 keeps it. |
| `variant / mode / size` | Button props | `"primary" / "filled" / "medium"` | Same values as Button. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
