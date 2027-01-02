A pill button with a heart. Liked turns the heart red with a small pop. The count goes up or down by one and shortens big numbers (1.2k). It uses aria-pressed and reads the count aloud in its name.

## Use
- Show the count when other people can see it.
- Send the change to your server in onChange and undo it if it fails.

## Avoid
- Do not use it for a choice that needs a reason, like a rating.
- Do not change the heart color. Red means liked.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `liked / defaultLiked` | boolean | `false` | Controlled or starting state. |
| `count` | number | — | Total likes. Leave it out to show only the heart. |
| `onChange` | (liked) => void | — | Runs when the state flips. |
| `label` | string | `"Like"` | The aria-label, plus the count. |
| `size` | "small" \| "medium" | `"small"` | 36 or 40px tall. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
