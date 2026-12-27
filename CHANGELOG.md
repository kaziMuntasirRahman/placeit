# Changelog

## v0.3.0 — 2026-12-27

### Added

- Save Property button on property cards
  (`src/components/PropertiesForSaleCart.jsx`). Saved property ids are kept in
  `localStorage` under `placeit-saved-properties`, so a saved property stays
  saved after a page reload; clicking again removes it.
- Maximum-price filter in the Properties For Sale & Rent section
  (`src/components/Properties4Sale.jsx`). Leaving it empty shows every price,
  and Clear Filters resets it along with the other filters.

## v0.2.0 — 2026-12-18

### Added

- Minimum-bedrooms filter (Any / 2+ / 3+ / 4+ / 5+) and a Clear Filters button in
  the Properties For Sale & Rent section (`src/components/Properties4Sale.jsx`).
  The button only shows when a search, listing type, sort or bedrooms filter is active.
- Search by name or occupation in Our Best Agents
  (`src/components/BestAgents.jsx`), with a result count, a loading spinner and
  an empty state when no agent matches.

### Fixed

- Agent photos now lazy-load, and agent social/website links open with
  `noopener,noreferrer`.

## v0.1.0 — 2026-12-03

### Added

- Search, Sale/Rent filter and price sort in the Properties For Sale & Rent section
  (`src/components/Properties4Sale.jsx`): search by property name or location, filter
  by listing type (All / Sale / Rent), sort by price (low to high / high to low),
  a result count, a loading spinner and an empty state when nothing matches.
- Alt text and lazy loading for property card images
  (`src/components/PropertiesForSaleCart.jsx`).

### Fixed

- Corrected the properties data fetch path to `data/PropertiesForSale.json` to match
  the actual file name in `public/data/`.
