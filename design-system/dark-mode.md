# Dark mode check

The **Dark mode check** cards (group "Dark mode check") show every Open UI component in dark mode, one card per group. Each card forces `data-theme="dark"` and scans itself when it loads.

## What the scan does
- Reads every visible text and measures its contrast against the real background behind it (4.5:1 for normal text, 3:1 for large text).
- Looks for leftover pure-white fills that should have flipped to dark.
- Skips soft and disabled text on purpose (`text-soft-400`, `text-disabled-300`).
- Measures each low-contrast text again in light mode. If it is just as low there, it is a brand color and not a dark mode bug.

## Result
- 51 components, 10 cards, **0 dark-only problems**.
- Fixed because of this check:
  - Gray Avatar: black text on a dark fill (1.4:1) now uses `text-strong-950`.
  - Primary and error text (link buttons, link hover, stroke, lighter and ghost buttons, required star, hint error, over-limit counter, destructive menu item) now use the 400 step in dark. They were 2.5 to 4.3:1.
  - Lighter and stroke Badges, light Status Badges and the Datepicker range days use the lighter `-dark` step in dark.
- Still low, and the same in light mode: white text on filled colored fills (Badge filled, Button error filled, Banner, FancyButton destructive). These are brand colors; change the tokens if you want them higher.

## How to run it again
Open any "Dark mode check" card. The bar at the top shows the count and each component shows OK or the items to fix.
