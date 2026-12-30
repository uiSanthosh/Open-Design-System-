A soft shimmering block that holds the place of content that is still loading. Use rect, circle or text shapes. Hidden from screen readers. Set aria-busy on the parent while loading.

## Use
- Match the size of the real content so the page does not jump.
- Show 3 to 6 placeholders for a list.

## Avoid
- Do not show skeletons for more than a few seconds without a message.
- Do not animate many large blocks. It distracts.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `shape` | "rect" \| "circle" \| "text" | `"rect"` | Block, round or a line of text. |
| `width` | number \| string | `100%` | Width in px or any CSS size. |
| `height` | number \| string | `80 (rect), 12 (text)` | Height in px. |
| `radius` | number | `12` | Corner radius for rect. |
| `lines` | number | `1` | For text: how many lines. The last one is shorter. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
