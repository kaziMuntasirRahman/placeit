# Changelog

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
