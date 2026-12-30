A table with a bg-weak-50 header band, 64px rows separated by hairlines, a hover wash, row selection and click-to-sort headers. It can keep the header fixed while the body scrolls, show skeleton rows while loading, show an empty state, and take a footer such as Pagination. Build custom tables from DataTable.Root, Header, Head, Body, Row, RowDivider, Cell and Caption.

## Use
- Render StatusBadge, Avatar and Tag inside cells via render.
- Right-align numeric columns with align:"right".
- Pass rowKey so selection survives sorting or filtering.
- Add sortValue when a sortable cell shows a node instead of plain text.
- Put row actions in a last column with CompactButton and Dropdown.

## Avoid
- Do not add zebra striping; rows are separated by dividers.
- Do not make every column sortable. Pick the ones people compare.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `columns` | {key, header, render?, align?, muted?, sortable?, sortValue?}[] | `[]` | render(row) returns a node for custom cells. sortable makes the header a button. sortValue(row) gives the value to sort by when the cell shows a node. |
| `rows` | object[] | `[]` | Row data. |
| `selectable` | boolean | `false` | Adds a leading checkbox column with select all. |
| `selected` | any[] | — | Controlled selected row keys. |
| `defaultSelected` | any[] | `[]` | Initial selected row keys. |
| `onSelectionChange` | (keys: any[]) => void | — |  |
| `rowKey` | string \| (row, i) => key | — | Row field used as the key. Set it so selection survives sorting. |
| `sort` | {key: string, dir: "asc" \| "desc"} \| null | — | Controlled sort. |
| `defaultSort` | {key, dir} \| null | `null` | Initial sort. |
| `onSortChange` | (sort) => void | — | Click cycles ascending, descending, then off. |
| `manualSort` | boolean | `false` | Do not sort here. Use it when the server sorts and you pass sorted rows. |
| `stickyHeader` | boolean | `false` | Keep the header visible while the body scrolls. Set maxHeight too. |
| `maxHeight` | number \| string | — | Height of the scroll area. |
| `loading` | boolean | `false` | Shows skeleton rows. |
| `loadingRows` | number | `5` | How many skeleton rows. |
| `empty` | node | `No results block` | Shown when rows is empty. |
| `onRowClick` | (row) => void | — | Makes rows clickable and keyboard reachable. |
| `footer` | node | — | Content under the table, such as Pagination. |
| `caption` | node | — | Small caption below the table. |
| `spacing` | number | `8` | Space above the first row. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
