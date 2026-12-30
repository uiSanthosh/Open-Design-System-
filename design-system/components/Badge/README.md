A pill for counts, labels and status. Colors map to semantic status tokens, not raw hues.

## Use
- Use light or lighter by default; filled for the loudest signal.
- Always include text; do not rely on color alone.

## Avoid
- Do not use filled green or yellow badges for small text: white on success-base is 2.4:1.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `variant` | "filled" \| "light" \| "lighter" \| "stroke" | `"light"` | Light uses *-light fill with *-dark text. |
| `color` | gray\|blue\|orange\|red\|green\|yellow\|purple\|sky\|pink\|teal | `"gray"` | gray→faded, blue→information, orange→warning, red→error, green→success, yellow→away, purple→feature, sky→verified, pink→highlighted, teal→stable. |
| `size` | "medium" \| "small" | `"medium"` | 20px / 16px (small is uppercase 11px). |
| `icon` | icon name | — |  |
| `dot` | boolean | `false` | Leading dot. |
| `square` | boolean | `false` | Equal width and height for single characters. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
