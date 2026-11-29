# ZenjiGO Web

Next.js (TypeScript) web app for ZenjiGO riders and drivers. Uses the same API as the Flutter mobile apps.

## Features

### Public site
- Home, About, Features, Tours, Parcels, Contact, Privacy, Account deletion request
- Coastal Zanzibar-inspired design

### Rider portal (`/rider`)
- OTP login and registration
- Dashboard, book ride (quote + create), live tracking, cancel, rate
- Ride history, wallet, payment methods, saved places
- Parcels, tour packages, promotions, chat, profile

### Driver portal (`/driver`)
- OTP login and multi-step registration (multipart documents)
- Go online / offline, incoming requests, active trip, earnings, history
- Application status, chat, profile

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Default API base: `https://api.zenjigo.online/api/v1`. Override with `NEXT_PUBLIC_API_BASE`.

Legacy `.html` URLs redirect to the App Router routes (for example `/delete-account.html` → `/delete-account`).

## Project structure

```
zenjigo-web/
├── app/
│   ├── (site)/          # public marketing pages
│   ├── rider/           # rider auth + portal
│   └── driver/          # driver auth + portal
├── components/          # shared UI
├── lib/                 # api, config, format helpers
└── public/              # images, brand, mockups
```

## Notes

- Authenticated calls send `Authorization: Bearer <accessToken>` and refresh on 401 via `POST /auth/refresh`.
- Driver registration uses `multipart/form-data` for documents.
- Account deletion URL for Google Play: `https://zenjigo.online/delete-account`

© 2026 ZenjiGO
