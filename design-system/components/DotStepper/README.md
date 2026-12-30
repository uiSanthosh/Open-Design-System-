Small dots for carousels and onboarding. The current dot is primary-base.

## Use
- Add aria-labels for each step.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `count` | number | `4` |  |
| `current` | number | `0` |  |
| `size` | "medium" \| "small" | `"medium"` | 8px or 4px. |
| `onChange` | (i) => void | — |  |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
