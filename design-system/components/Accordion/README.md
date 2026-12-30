Collapsible rows; open rows turn bg-weak-50. The arrow can sit on either side and items can be disabled.

## Use
- Titles are label-sm; content paragraph-sm in text-sub-600.
- Hover and keyboard focus both turn the row bg-weak-50.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `items` | {title, content, icon?, disabled?}[] | `[]` |  |
| `type` | "single" \| "multiple" | `"single"` |  |
| `defaultOpen` | number[] | `[]` | Indexes. |
| `arrow` | "right" \| "left" | `"right"` | Which side the plus and minus sits on. |
| `iconClosed / iconOpen` | icon name | `"add-line" / "subtract-line"` | Custom open and close icons. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
