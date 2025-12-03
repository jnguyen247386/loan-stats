# Loan Stats Dashboard (XUSDC)

A minimal dashboard built with **Next.js (T3 Stack)**, **TypeScript**,
**TailwindCSS**, and **Recharts** to display TVL and APY statistics for
the XUSDC lending market.\
Data is fetched directly from the official MetalX loan stats API.

## Live Demo

https://loanstats7.vercel.app/

## GitHub Repository

https://github.com/jnguyen247386/loan-stats

## Features

-   TVL (Total Value Locked) chart\
-   APY (Annual Percentage Yield) chart\
-   Tab-based navigation\
-   Server-side data fetching\
-   Responsive chart visualizations\
-   Loading and error states\
-   Clean, simple UI built with TailwindCSS

## API Endpoints

TVL

    https://identity.api.prod.metalx.com/v1/loan/stats/tvl?token_symbol=XUSDC&days=7

APY

    https://identity.api.prod.metalx.com/v1/loan/stats/apy?token_symbol=XUSDC&days=7

## Tech Stack

-   Next.js 14 (App Router)
-   TypeScript
-   TailwindCSS
-   Recharts
-   Vercel (Deployment)

## Project Structure

    src/
      app/
        page.tsx
        loading.tsx
        error.tsx
        layout.tsx
      components/
        chart-tabs.tsx
        charts/
          tvl-chart.tsx
          apy-chart.tsx
        ui/
          tabs.tsx
      lib/
        loanStatsApi.ts
        format.ts
      types/
        loanStats.ts

## Running Locally

    git clone https://github.com/YOUR_USERNAME/loan-stats-dashboard.git
    cd loan-stats-dashboard
    npm install
    npm run dev

## Production Build

    npm run build
    npm start

## Deployment

This project is deployed using **Vercel**.\
Pushes to `main` trigger an automatic build and redeploy.

## QR code

Scan to open the live app:

[![QR Code](public/qr.png)](https://loanstats7.vercel.app/)