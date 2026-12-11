# Cryptop

Cryptop is a React dashboard for cryptocurrency market data and news. It includes a market overview, searchable coin list, coin details with price history, and cryptocurrency news.

## How it works

- `src/App.js` defines the page routes.
- `src/components/` contains the pages and reusable UI components.
- `src/redux/store.js` registers the Redux Toolkit Query APIs.
- `src/services/cryptoApi.js` fetches coin and exchange data; `src/services/cryptoNewsApi.js` fetches news.
- `src/services/rapidApi.js` adds the shared RapidAPI host and API-key headers.

The app uses React Router for navigation and Redux Toolkit Query for API requests and caching.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and set `REACT_APP_RAPIDAPI_KEY` to a RapidAPI key with access to the CoinRanking and Bing News Search APIs.
3. Start the development server with `npm start` (port 4000).

Run `npm test` for tests or `npm run build` for a production build.

## API key note

Create React App embeds `REACT_APP_*` values into the client bundle. This setup keeps the key out of source control, but does not make it secret in a deployed browser app. Use a server-side proxy for production credentials, and revoke any key that has previously been committed to the repository.
