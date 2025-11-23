# Tablet POS Interface

A React Native POS application built with Expo for tablet devices in landscape mode.

## Tech Stack

- **Framework**: React Native (Expo)
- **Language**: TypeScript (Strict typing)
- **Styling**: NativeWind v2 (Tailwind CSS for React Native)
- **State Management**: Zustand
- **Icons**: Lucide React Native

## Features

- Tablet-optimized landscape interface
- Two-column layout (35% cart, 65% menu)
- Product browsing with category filtering
- Item customization with quantity and notes
- Real-time cart management
- Automatic tax calculation (10%)
- Dark theme UI

## Getting Started

### Prerequisites
- Node.js installed
- Expo Go app on your mobile device/tablet
- Android Studio or Xcode (optional, for emulators)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npx expo start
```

Or clear cache and start:
```bash
npx expo start -c
```

3. Run on your device:
- Scan the QR code with Expo Go app (Android/iOS)
- Press `a` for Android emulator
- Press `i` for iOS simulator
- Press `w` for web (not optimized for tablet layout)

## Project Structure

```
src/
├── components/
│   ├── Cart.tsx
│   ├── CartItem.tsx
│   ├── ItemDetailsModal.tsx
│   ├── Menu.tsx
│   └── ProductCard.tsx
├── data/
│   └── data.ts
├── hooks/
│   └── useProducts.ts
└── store/
    └── cartStore.ts
```

### Configuration Files
- `babel.config.js` - Babel configuration with NativeWind plugin
- `tailwind.config.js` - Tailwind CSS configuration
- `app.d.ts` - TypeScript declarations for NativeWind
- `tsconfig.json` - TypeScript configuration with strict mode

## Key Components

### Menu Component
Displays products in a grid layout with category filtering. Products can be selected to view details and add to cart.

### Cart Component
Shows current order items with quantity, price calculations including subtotal, tax, and total.

### ItemDetailsModal
Allows users to customize items before adding to cart with quantity selection and special instructions.

### State Management
Uses Zustand for global cart state management with actions for adding, removing, and updating items.

## Data Structure

### Products
Each product includes:
- Unique ID
- Name and price
- Category ID
- Stock status (in stock/out of stock)
- High-quality food images from Unsplash

### Categories
Four main categories:
- **Appetizers** - Salads, bread, starters
- **Main Course** - Chicken, beef, seafood
- **Dessert** - Cakes, ice cream
- **Beverages** - Juices, coffee, tea

### Mock Data
The app includes 10 sample products with realistic pricing and images.
