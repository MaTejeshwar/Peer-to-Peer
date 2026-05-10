# NexusNode | P2P EV Charger Network

A high-tech, cyber-navigation themed Peer-to-Peer Electric Vehicle (EV) Charger Sharing Platform. This project provides a stunning "glassmorphic" interface allowing users to locate, view, and book EV chargers with dynamic pricing based on time of day.

## Features

- **High-Tech Map Interface**: Fully customized dark mode Carto tiles rendered with Leaflet to simulate an advanced navigation system.
- **Dynamic Pricing Calculator**: Pricing automatically adjusts based on off-peak and peak hours (e.g., higher rates between 4 PM and 9 PM).
- **Double Booking Prevention**: Logic implemented in the booking system checks requested time slots against existing reservations to prevent overlap.
- **Simulated Search & Data**: Programmatically generates random charger networks in any location you search, offering various types (Level 2, DC Fast, etc.) with randomized statuses.

## Tech Stack

- **Framework**: React 18 with Vite
- **Styling**: Vanilla CSS (CSS Variables, Glassmorphism, Neon glow effects)
- **Map Engine**: React-Leaflet (`react-leaflet` + `leaflet`)
- **Icons**: Lucide React
- **Date Manipulation**: Native JavaScript `Date` API

## Deployment

This project is fully ready to be deployed on **Vercel** or **Netlify**.

### Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser to the local URL (typically `http://localhost:5173/`).

### Production Build

To create a production build for deployment:

```bash
npm run build
```

The output will be available in the `dist` directory, which can be uploaded to Vercel or Netlify. For automated deployment, link your GitHub repository to your preferred hosting provider, and the build command `npm run build` with the publish directory `dist` will be automatically detected.
