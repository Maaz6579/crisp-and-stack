# Crisp & Stack

<p>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs&logoColor=white">
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white">
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white">
  <img alt="Cypress" src="https://img.shields.io/badge/Cypress-16-69D3A7?logo=cypress&logoColor=white">
</p>

**Crisp & Stack** is a responsive restaurant ordering experience for a modern smash-burger concept. It presents the menu, supports category and spice-level filtering, enables item customization, manages a pickup or delivery tray, applies promotional codes, and shows a simulated live-order confirmation tracker.

## Problem Statement

Restaurant customers benefit from a clear, fast ordering interface that combines menu discovery with transparent customization and checkout totals. This project delivers that front-end experience with tactile visual design, responsive layouts, and immediate feedback for each ordering step.

## Objectives

- Present burgers, chicken, loaded fries, shakes, and dips in a searchable menu.
- Let customers customize supported menu items and add special kitchen notes.
- Provide an interactive tray with quantity controls, pickup/delivery selection, promotions, tax, and delivery fees.
- Create a polished post-order tracking experience.
- Demonstrate a reusable React architecture for an ordering concept.

## Key Features

| Feature | Implementation |
|---|---|
| Menu filtering | Text search, category selection, and spice-level filters |
| Combo bundles | Three preconfigured meal bundles with bundle pricing |
| Item customization | Patty, cheese, sauce, heat, and add-on options where configured |
| Cart management | Quantity updates, item removal, special notes, and live totals |
| Fulfillment choice | Pickup or delivery with delivery-fee calculation |
| Promotional codes | `SMASH10`, `DIRTYFRY`, and `NIGHTLATE` |
| Tax calculation | 8.875% estimated NYC sales tax |
| Order confirmation | Random ticket ID and animated kitchen-stage tracker |
| Visual feedback | Framer Motion transitions, Lucide icons, and canvas confetti |
| Responsive UI | Mobile and desktop layouts with Tailwind CSS |

## Technology Stack

| Area | Technology |
|---|---|
| Framework | Next.js 15 |
| UI library | React 19 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 3, PostCSS |
| Animation | Framer Motion 12 |
| Icons | Lucide React |
| Utilities | clsx, tailwind-merge |
| Effects | canvas-confetti |
| Testing/tooling | Cypress, npm |

## Architecture Overview

The application uses the Next.js App Router and is primarily client-rendered:

```text
Browser
  -> src/app/page.tsx
  -> React UI components
  -> CartProvider (src/context/CartContext.tsx)
  -> Static menu data (src/data/menu.ts)
```

The `CartProvider` owns tray state, customization values, fulfillment type, promotional discounts, totals, and active order state. Menu and combo content is static TypeScript data. There is currently no backend, database, external order API, authentication, payment provider, or persistent browser storage.

## Project Structure

```text
.
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── BentoCombos.tsx
│   │   ├── CartDrawer.tsx
│   │   ├── CustomizerModal.tsx
│   │   ├── DealsAndLocations.tsx
│   │   ├── FloatingCartPill.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── MenuSection.tsx
│   │   ├── Navbar.tsx
│   │   └── OrderConfirmationModal.tsx
│   ├── context/
│   │   └── CartContext.tsx
│   ├── data/
│   │   └── menu.ts
│   └── types/
│       └── index.ts
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

## Installation

### Prerequisites

- Node.js 18.18 or newer
- npm

### Steps

```bash
git clone <repository-url>
cd "Crisp and Stack"
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Configuration

No environment variables are currently required. The application uses static menu data and remote Unsplash images configured in `next.config.mjs`.

If environment variables are added in the future, keep secrets in a local `.env.local` file and never commit that file.

## Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run the configured Next.js lint command |

## Production Build

```bash
npm run build
npm run start
```

## API and Database

This project does not currently expose API routes or connect to a database. Orders, cart contents, promotions, and totals are held in React state and are cleared when the page reloads.

## Promotional Codes

The checkout currently recognizes:

- `SMASH10` — 10% discount
- `DIRTYFRY` — 15% discount
- `NIGHTLATE` — 20% discount

These values are front-end demonstration logic and do not represent server-validated promotions.

## Future Improvements

- Add persistent cart storage.
- Integrate authenticated customer accounts.
- Add server-side menu and order APIs.
- Connect a database for menu, inventory, locations, and order history.
- Integrate a secure payment provider.
- Replace simulated kitchen stages with real order status updates.
- Add automated component and end-to-end tests.
- Add real restaurant image assets and an image optimization strategy.

## Contributing

1. Fork the repository.
2. Create a feature branch:
   ```bash
   git checkout -b feature/your-feature
   ```
3. Make focused changes and verify with `npm run build`.
4. Commit with a descriptive message.
5. Open a pull request explaining the problem and solution.

## License

No license is currently included. Add an appropriate `LICENSE` file before defining redistribution and reuse terms.
