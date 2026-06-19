# Delivery Map

React + TypeScript pickup point selector built on the Delivery Gateway public GraphQL API.

The app shows pickup points inside the current map viewport, clusters markers for readability, lets the user search for a city or street address with OpenStreetMap Nominatim, and opens a details panel for the selected pickup point.

## Tech Stack

- React 19 RC with TypeScript
- Vite on port `3000`
- Apollo Client for GraphQL requests
- React Leaflet and `react-leaflet-cluster` for the map and clustered markers
- OpenStreetMap tiles
- Nominatim geocoding for search
- Tailwind CSS for layout and most styling
- MUI for form/list/alert/button controls in the search and details UI

## Installation

```sh
npm install
```

## Development

```sh
npm run dev
```

Open http://localhost:3000.

The dev server port is configured in `vite.config.ts`.

## Build

```sh
npm run build
```

To build with the staging values:

```sh
npm run build:staging
```

## Lint

```sh
npm run lint
```

## Environment variables

The app uses Vite environment files by mode:

- `.env.development` for `npm run dev`
- `.env.staging` for `npm run build:staging`
- `.env.production` for `npm run build`

Each file defines:

```text
GRAPHQL_ENDPOINT=
GEOCODING_ENDPOINT=
SESSION_ID=
```

## Data Flow

1. `MapBoundsController` reads the visible Leaflet bounds.
2. `usePickupPoints` creates a Delivery Gateway pickup point session and queries pickup points inside those bounds.
3. `Map` renders the returned points as clustered markers.
4. Clicking a marker opens `DetailsPanel`.
5. `Search` uses `usePickupPointSearch` to geocode free-text locations.
6. Selecting a search result updates `mapFocus`, and `MapFocusController` flies the map to that location.

## API Notes

Pickup points are loaded with a bounding-box filter:

```graphql
session(id: ID!) {
  pickupPoint {
    pickupPoints(filters: $filters) {
      points(first: 100, page: 1) {
        data {
          id
          name
          type
          address { country city postalCode addressLine1 addressLine2 }
          location { latitude longitude }
          openingHours { day start { hour minute } end { hour minute } }
          operator { name operator }
          provider { name provider }
        }
      }
    }
  }
}
```

Search uses:

```text
https://nominatim.openstreetmap.org/search
```

with `format=jsonv2`, `addressdetails=1`, and `limit=5`.

## AI usage
- Minimal styling
- Creating comments/readme
- Selecting API for search input
- Fixing bugs

## For the future
- More error handling
- Abort fetching pickup points while zooming in/out to avoid layout glitching
- Close search result dropdown when an item is selected
- Better styling for markers (to add more visbility)
- Caching the previously showed pickup points, to make the user journey smoother
