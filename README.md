# Grocery Inventory Management System

A Bauhaus-inspired web application for managing grocery inventory with admin and user roles.

## Features

- **Role-Based Access**: Admin and User roles with different permissions
- **Inventory Management**: Add, edit, delete, and search grocery items
- **Stock Alerts**: Visual indicators for low stock and out-of-stock items
- **Bauhaus Design**: Clean geometric design with bold colors and typography
- **Responsive**: Works on desktop and mobile devices

## Demo Credentials

- Admin: `admin` / `admin123`
- User: `user` / `user123`

## Tech Stack

- React 18
- Vite
- React Router
- LocalStorage for data persistence

## Getting Started

Install dependencies:
```bash
npm install
```

Run development server:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

## Netlify Deployment

This project is ready for Netlify deployment:

1. Push to GitHub
2. Connect repository to Netlify
3. Build settings are configured in `netlify.toml`
4. Deploy automatically

Or use Netlify CLI:
```bash
npm run build
netlify deploy --prod --dir=dist
```
