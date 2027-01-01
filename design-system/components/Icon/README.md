Renders a Remix Icon from the embedded set at 20px by default; the bundle ships the 113 glyphs the components use.

## Use
- Use the Line style for controls and the Fill style for status (alert, banner, toast, status badge).
- Keep glyphs at 20px inside 40/36px controls; the `.remixicon path` rule scales the artwork to 89.96% so icons sit optically inside the 20px box.
- Color comes from `currentColor`: set `text-sub-600` for resting icons and `text-soft-400` for placeholders.

## Avoid
- Do not mix icon families; Open UI is Remix Icon only.
- Do not use emoji as icons.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `name` | string | — | Remix icon name, e.g. "add-line", "arrow-right-s-line". See Icon.names. |
| `size` | number \| string | `20` | Pixel size. 16 in tags, hints and small badges; 20 everywhere else. |

## Provide
Nothing beyond the props above.
