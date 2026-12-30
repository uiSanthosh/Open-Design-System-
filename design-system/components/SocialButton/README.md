A button for sign in and sign up with another service. It uses the provider logo from Remix Icon and the brand color. Filled uses the brand color. Stroke is white with the logo in color. Apple, GitHub, X and Amazon flip to white in dark mode.

## Use
- Put the most used provider first.
- Use the default label so people know what happens.
- Use iconOnly in a row of three or more providers.

## Avoid
- Do not change the brand colors of a provider.
- Do not mix filled and stroke buttons in one list.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `provider` | "apple" \| "github" \| "x" \| "amazon" \| "google" \| "facebook" \| "linkedin" \| "microsoft" | `"github"` | Picks the logo, label and brand color. |
| `mode` | "filled" \| "stroke" | `"filled"` | Brand fill or white with a border. |
| `size` | "medium" \| "small" | `"medium"` | 40 or 36px tall. |
| `iconOnly` | boolean | `false` | Square button with the logo only. The label becomes the aria-label. |
| `loading` | boolean | `false` | Shows a Spinner and blocks clicks. |
| `icon` | icon name | — | Use another Remix icon for a provider that is not listed. |
| `color` | CSS color | — | Brand color for a custom provider. |
| `disabled` | boolean | `false` | Flat disabled look. |
| `children` | node | `"Continue with <name>"` | Button label. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
