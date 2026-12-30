A surface that groups related content. It has three looks (stroke, shadow, filled) and four padding sizes. Add Card.Header for a title, text and actions, and Card.Footer for buttons.

## Use
- Use stroke cards on white pages and shadow for cards that float.
- Keep one main action in the footer.

## Avoid
- Do not put a card inside another card.
- Do not use more than one shadow card in a row of cards.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `variant` | "stroke" \| "shadow" \| "filled" | `"stroke"` | Border, soft shadow or weak fill. |
| `padding` | "none" \| "sm" \| "md" \| "lg" | `"md"` | 12, 20 or 24px. none is for tables or images that touch the edges. |
| `as` | element | `"div"` | Render as section, article or a link. |
| `Card.Header title / description / actions` | node | — | Title block with optional buttons on the right. |
| `Card.Footer` | node | — | Row of actions with a top border. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
