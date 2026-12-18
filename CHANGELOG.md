# Changelog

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
