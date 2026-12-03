# PlaceIt

A real estate web app for browsing properties for sale and rent, built with React + Vite.

## Features

- Home page with image slider, property search form, featured properties, agents and sponsors
- Properties for Sale & Rent section with search by name or location, Sale/Rent filter,
  price sort (low to high / high to low), result count, loading spinner and an empty state
- Property cards with photo, Sale/Rent badge, price, location, beds, baths, garage and area
- Pages for About, Properties, Agents, Gallery and Blog
- Firebase authentication: login, register and update profile

## Tech Stack

- React 18 + Vite
- React Router
- Tailwind CSS + daisyUI
- Firebase
- Swiper, SweetAlert2, React Icons

## Getting Started

```bash
npm install
npm run dev
```

## Data

Property, agent and search data live as JSON files under `public/data/`
(`PropertiesForSale.json`, `bestAgents.json`, `SearchItems.json`, `NavLinks.json`).

## Changelog

See [CHANGELOG.md](./CHANGELOG.md).
