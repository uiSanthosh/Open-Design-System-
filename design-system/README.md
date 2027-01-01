Docs site (every component with live preview, code and props): https://claude.ai/artifact/Nj9TnGPWzehTQ4h8EqQbFC

Open UI is a neutral-first SaaS design system with one blue accent, nine semantic status families, a Remix Icon set and Inter type. Build every screen from the semantic tokens below; reach for raw palette steps (`blue-500`, `gray-200`) only when a token does not exist.

## Color
- **Surfaces:** page, cards, inputs and popovers sit on `bg-white-0`. Subtle fills (row hover, disabled fields, segmented tracks, sidebar tabs) use `bg-weak-50`. Control rails (checkbox, radio, switch, slider, progress) rest on `bg-soft-200` and darken to `bg-sub-300` on hover. The strongest fill is `bg-strong-950` with `text-white-0` on it; it flips to white in dark.
- **Text:** `text-strong-950` for headings and values (17.9:1 on `bg-white-0`), `text-sub-600` for labels and body (6.7:1), `text-soft-400` for placeholders, hints and inactive icons (5.0:1 on `bg-white-0` in light, 4.9:1 on dark; it is overridden in `components/bundle.css` to pass AA), `text-disabled-300` for disabled. In dark, `text-sub-600` is 7.1:1 on `bg-white-0`.
- **Borders:** 1px `stroke-soft-200` is the default border; `stroke-sub-300` for dashed dropzones and heavier dividers; `stroke-strong-950` only for a focused or active control.
- **Brand:** `primary-base` (blue-500) is for the one main action per view, links, and selected controls (5.1:1 on white; `static-white` on it is 5.1:1). `primary-darker` is hover, `primary-dark` pressed, `primary-alpha-10` is the tint behind stroke and ghost hovers.
- **Status:** each of the nine families (information, warning, error, success, away, feature, verified, highlighted, stable) has `-dark`, `-base`, `-light`, `-lighter`. Use `-base` for icons and filled chips, `-lighter` for soft backgrounds with `-base` text, `-light` for mid tints with `-dark` text. Hue map: blue = information, orange = warning, red = error, green = success, yellow = away, purple = feature, sky = verified, pink = highlighted, teal = stable; `faded-*` is the neutral status. White on `error-base` is 3.7:1 and on `success-base` 2.4:1: fine for 14px medium labels with an icon, weak for small text, so always pair color with a word or glyph.

## Typography
- Inter (variable, 100 to 900) for everything; Geist Mono for code. Medium 500 is the working weight; 400 is for paragraphs.
- UI text: `label-sm` (14/20) for buttons, tabs and menu items; `paragraph-sm` (14/20) for inputs, table cells and menu content; `label-xs` / `paragraph-xs` (12/16) for badges, tags, hints, helper text.
- Headings: `title-h1` to `title-h6` at weight 500 with -1% to 0 tracking. Section eyebrows: `subheading-xs` / `subheading-2xs`, uppercase, 2% to 6% tracking.
- Long-form docs use `doc-label` and `doc-paragraph` (18/32).
- Large type tightens: -1.5% at 18 to 24px, -1.1% at 16px, -0.6% at 14px. Reuse the token styles rather than setting letter-spacing by hand.

## Spacing and sizing
- 4px base (Tailwind scale). Controls come in four heights: 40 (medium), 36 (small), 32 (xsmall), 28 (xxsmall). Input and button heights match.
- Inline gaps: 12px between a button icon and label, 8px inside inputs and alerts, 6px for stacked label, control and hint. Dropdown and command-menu padding is 8px, modal sections 20px.
- Icons are 20px in 40/36px controls and 16px in tags, hints and small badges.

## Radius
- 8px (`radius-lg`) for small controls, alerts and menu items; 10px (`radius-10`) for medium buttons and inputs, accordion rows and segmented tracks; 12px (`radius-xl`) for textareas, dropzones and large alerts; 16px (`radius-2xl`) for dropdown, popover and command surfaces; 20px (`radius-20`) for modals; `radius-full` for pills, avatars and switches. 6px (`radius-md`) for tags and status badges.

## Elevation and borders
- Prefer a 1px `stroke-soft-200` ring to a shadow. Inputs and stroke buttons add `shadow-regular-xs`, which drops to none on hover.
- Floating surfaces (dropdown, popover, modal, toast) use `shadow-regular-md` plus the ring. Tooltips use `shadow-tooltip`. The `shadow-custom-*` layers are for large marketing cards.

## States and focus
- Hover shifts a fill one step (`bg-white-0` to `bg-weak-50`; `primary-base` to `primary-darker`; stroke buttons lose their ring). Disabled is flat: `bg-weak-50` fill, `text-disabled-300` text, no ring, no shadow, no pointer events.
- Focus-visible is a 2px page-color gap plus a 4px tint ring: `shadow-button-primary-focus` for primary, `shadow-button-important-focus` plus a `stroke-strong-950` border for neutral controls and inputs, `shadow-button-error-focus` for error. Compact buttons invert to `bg-strong-950` on focus.
- In specimens, add the class `is-hover` or `is-focus` to a component to show that state without interaction.

## Motion
- Color, shadow and ring changes: 200ms ease-out. Sliding indicators (segmented pill, tab underline): 300ms `cubic-bezier(.65, 0, .35, 1)`. Progress fills: 300ms ease-out. Accordion height: 200ms ease-out.

## Dark theme
- Set `data-theme="dark"` on an ancestor. Only the semantic tokens (`bg-*`, `text-*`, `stroke-*`, `faded-*`, status, `overlay`, `social-*`) change; palette steps are constant. Do not pick `neutral-*` steps directly in components or they will not flip. Status text gets lighter (`-dark` becomes the 400 step) and status tints become translucent.

## Iconography
- Remix Icon only, at 24px artwork scaled to 89.96% (`.remixicon path`) inside a 20px box. Line glyphs for controls, Fill glyphs for status (info, warning, error, success, magic). No emoji.

## Components
- `window.OpenUI` exposes 75 components (Icon plus 74 UI components) and one function, `toast()` from `components/bundle.js`; load React 18, `tokens.css`, `components/bundle.css`, then the bundle. Each component's props and do/don't rules are in `components/<Name>/README.md`.
- Compose, do not restyle: choose a variant, mode and size from the props. Compose forms as Label, then Input, Select or Textarea, then Hint, in a 6px column.
- Overlays (Modal, Drawer, Dropdown, Popover, CommandMenu) accept `inline` or render as panels; supply the scrim, positioning and focus trapping yourself in production.

- Action buttons: CopyButton, DownloadButton, FollowButton, HoldButton, LikeButton, PlayButton, RefreshButton, SendButton, SlideToConfirm, SortButton, SplitButton and UndoButton build on Button. Buttons that do async work (Download, Send, Refresh) accept a function that returns a promise and show their own busy, done and error states.
- Loading and feedback: set `loading` on Button, FancyButton, SocialButton or DataTable. Use Skeleton for page areas, Spinner for short actions and EmptyState when a list has nothing. Put one `<Toaster />` in the app and call `toast.success()`, `toast.error()` or `toast()` from anywhere.

## Accessibility and RTL
- **Pass-through props:** every component spreads unknown props (`id`, `name`, `aria-*`, `data-*`, `onClick`, `style`) onto its main element, and every component accepts a `ref`. For form controls the props land on the real `<input>`, `<textarea>` or trigger button.
- **Names:** icon-only buttons need `aria-label` (ButtonGroup items take `'aria-label'`). A Checkbox, Radio, Switch, Input or Textarea without a visible label needs `aria-label`. Give each Breadcrumb and Pagination on a page its own `aria-label`.
- **Errors:** `hasError` sets `aria-invalid` on Input, Textarea, Select and DigitInput. Link the Hint to the field yourself: give the Hint an `id` and pass `aria-describedby` to the field.
- **Select:** takes `id`, `name` (adds a hidden input for forms), `aria-label`, `aria-labelledby` and `aria-describedby`. Popover takes `label` for its dialog name.
- **Contrast:** colored text and filled backgrounds use AA-safe tokens set in `components/bundle.css`: `--error-text`, `--success-text`, `--warning-text`, `--primary-text`, `--error-solid` and `--gray-solid`. Disabled controls are exempt under WCAG and keep their soft color.
- **RTL:** set `dir="rtl"` on the page or any parent. Spacing and positions use logical properties, arrows in Breadcrumb, Pagination, Datepicker and submenus mirror, and the SegmentedControl pill follows the direction. Slider and ColorPicker stay left to right by design.
- **Small screens:** Modal, Drawer, menus, popovers, Toaster and DataTable fit a 375px wide screen. DataTable scrolls sideways inside its own box.

## Charts
- LineChart, AreaChart, BarChart, DonutChart and Sparkline are original open-source code (MIT). They draw plain SVG and need no chart library, so nothing extra to install or license.
- Series colors are the eight `--chart-1` to `--chart-8` tokens, with their own light and dark values. Use them in this fixed order and never cycle past eight; group the rest as Other. The order was checked for colorblind separation (worst neighbor pair ΔE 13.6 light, 13.3 dark; normal vision 20+), so a series keeps its color for the same entity everywhere. Four light colors sit below 3:1 contrast on white, so every chart ships a legend, a tooltip and a table view (`tableView`).
- Every chart is responsive (width fills the container), keyboard readable (arrow keys, Home, End, Esc), and keeps a hidden data table for screen readers. One axis only: never plot two y scales in one chart.
