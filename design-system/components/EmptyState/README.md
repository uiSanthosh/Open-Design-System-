A centered block that tells people why a list or table is empty and what to do next. It has an icon, a title, one sentence and up to two actions.

## Use
- Say what is empty and give one clear next step.
- Use a different message for "no results" and "nothing yet".

## Avoid
- Do not blame the person. Say what to try.
- Do not add more than two actions.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `icon` | icon name | `"inbox-line"` | Remix icon in the round tile. |
| `title` | node | — | Short title. |
| `description` | node | — | One sentence. |
| `actions` | node | — | Buttons under the text. |
| `size` | "medium" \| "small" | `"medium"` | Use small inside a table or card. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
