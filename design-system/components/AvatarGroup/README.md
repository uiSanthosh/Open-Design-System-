A stack of avatars separated by a 2px ring, with a +N overflow chip.

## Use
- Overlap is 16px at 64px and up, 12px at 40 to 56px, 8px below.

## Avoid
- Do not show more than 5 faces before collapsing.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `avatars` | {initials?, src?, color?}[] | `[]` | Avatars in order. |
| `size` | number | `40` | Avatar size. |
| `max` | number | `4` | Shown before +N. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
