A command palette up to 720px wide: search field, grouped filterable actions, and an optional 48px footer with key hints. Arrow keys move the highlight, Enter runs it. Set modal to show it as a top-aligned dialog on a blurred scrim, with hotkey="k" for ⌘K.

## Use
- Open with hotkey="k" and keep focus inside.
- Show the Navigate, Select and Close hints in the footer.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `groups` | {heading, items:{label, icon?, shortcut?, disabled?, onSelect?}[]}[] | `[]` |  |
| `placeholder` | string | `"Type a command or search…"` |  |
| `size` | "small" \| "medium" | `"small"` | Item size. |
| `hints` | {keys: string[], label}[] | — | Footer key hints. |
| `footer` | node | — | Custom footer; use CommandMenu.Footer and CommandMenu.FooterKeyBox. |
| `modal` | boolean | `false` | Dialog on a scrim. |
| `open` | boolean | — | Controlled open state (modal). |
| `defaultOpen` | boolean | `false` |  |
| `onOpenChange` | (open: boolean) => void | — |  |
| `hotkey` | string | — | Letter that opens it with ⌘ or Ctrl, for example "k". |
| `onSelect` | (item: any) => void | — |  |
| `onClose` | () => void | — |  |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
