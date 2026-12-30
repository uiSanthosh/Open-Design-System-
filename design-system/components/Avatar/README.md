A circular user image or initials. Falls back to a person glyph.

## Use
- Use two initials at 20 to 32px; keep initials uppercase.
- Status dots use success-base, faded-base, error-base with a 4px bg-white-0 ring.

## Avoid
- Do not pair color with meaning; color is decorative.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `size` | 20\|24\|32\|40\|48\|56\|64\|72\|80 | `40` | Pixel diameter. |
| `color` | "gray" \| "yellow" \| "blue" \| "sky" \| "purple" \| "red" | `"gray"` | Initials background (200 step) and text (950 step). |
| `src` | string | — | Image URL; consumer provides it. |
| `status` | "online" \| "offline" \| "busy" | — | Status dot, scaled with size. |
| `notification` | boolean | `false` | Red dot. |
| `children` | string | — | Initials. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
