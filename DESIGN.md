# DESIGN.md

> **System Philosophy:** Sleek, high-density logistics UI built on Material UI v6+ (`@mui/material`) theme tokens, crisp borders over heavy shadows, and predictable overflow rules.

## Visual Tokens & Theming

- **Surfaces (Light Default):** Canvas `#F5F7FA`, elevated cards/panels `#FFFFFF`, subtle inset wells `#F0F3F8`, hairline borders `1px solid #E2E8F0`.
- **Role AppBar Accents:** Admin (`/admin`) uses deep slate-blue `#1D4ED8` / `#0F172A`; Driver (`/workspace`) uses dispatch teal `#0F766E`; Login (`/login`) uses a centered card on a subtle neutral canvas.
- **Semantic Status & Priority Chips:**
  - `Delivered`: soft emerald fill + dark green text/icon.
  - `Out for Delivery`: soft sky/blue fill + indigo/blue text.
  - `Failed`: soft rose fill + crimson text (paired with `driverNote` tooltip/caption).
  - `Unassigned`: neutral slate chip.
  - Priority: `Express` (amber/warning), `Fragile` (purple/secondary or coral), `Standard` (outlined neutral).
- **Elevation:** Default `elevation={0}` with `1px` borders; reserve shadows (`elevation={2}`–`4`) for floating drag previews, menus, and dialogs.

## Typography & Numeric Discipline

- **Font Stack:** Inter or Roboto (`tabular-nums` on COD totals, counts, tracking IDs, and phone numbers so columns never jitter).
- **Hierarchy:** Page title `1.25rem` (`600`), section headers `0.95rem` (`600`), KPI values `1.5rem`–`1.75rem` (`700`), dense table cells `0.8125rem` (`400`–`500`).
- **Truncation:** Use `noWrap` + `textOverflow: 'ellipsis'` on street addresses and manifest summaries, paired with `Tooltip` (or `Popover` for full item lists).

## Layout & Spacing

- **Primitives Only:** `Box`, `Stack`, `Grid`, `Paper`, `Card`, `AppBar`, `Toolbar`, `Chip`, `Dialog`, `Collapse`, `Alert`, `Tooltip`, `TableContainer`.
- **Spacing Rhythm:** `8px` base grid (`p: 2` / `p: 3` for sections, `gap: 1.5`–`2` between cards/controls).
- **Shared Chrome:** Single `AppBar` displaying brand, active role badge, signed-in email, and `Logout` action.

## Pattern Specifications

- **Master Table (`/admin`):** `TableContainer` with `overflowX: 'auto'`, `tableLayout: 'fixed'`, explicit column widths, sticky left (`Tracking ID`) and sticky right (`Actions`) cells with opaque backgrounds, and inline `Select` controls for `Priority` and `Status`.
- **Split-Screen Dispatch Board (`/admin`):** Equal-height side-by-side panels on desktop (`md+`), stacked on mobile, showing live counts and clear drop-zone outlines during drag active states.
- **Driver Route Cards (`/workspace`):** Compact horizontal stop rows with drag handle, `routeOrder` badge, truncated address, `Collapse` manifest drawer/panel, and `Deliver` / `Fail` actions (`Fail` triggers `Dialog` with required note validation).
- **States:** Use `Skeleton` for initial seed loading, `Alert` for auth/API errors, and concise empty-state `Paper` blocks with clear next actions.
