# 7ally_ad - Algerian Dessert E-commerce Website

A modern, responsive e-commerce website for 7ally_ad, a premium dessert brand serving all 58 wilayas of Algeria.

## Features

- 🎨 Modern, responsive design with soft pastel colors (pink, cream, brown)
- 🛍️ Complete e-commerce functionality (shop, cart, checkout)
- 🗺️ Support for all 58 Algerian wilayas
- 🔍 Product search and category filtering
- 📱 Mobile-first responsive design
- ⚡ Built with Next.js 15 and React 18
- 🎨 Styled with Tailwind CSS
- 🛒 Shopping cart with localStorage persistence
- 📦 Product catalog with featured items
- ✨ Smooth animations and transitions

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Fonts**: Inter & Playfair Display (Google Fonts)

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── cart/              # Shopping cart
│   ├── checkout/          # Checkout page
│   ├── contact/           # Contact page
│   ├── order-confirmation/ # Order confirmation
│   ├── product/[id]/      # Product details
│   ├── shop/              # Shop page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── Footer.tsx
│   ├── Navbar.tsx
│   └── ProductCard.tsx
├── context/               # React Context
│   └── CartContext.tsx
├── data/                  # Static data
│   ├── products.ts
│   └── wilayas.ts
└── types/                 # TypeScript types
    └── index.ts
```

## Pages

- **Home**: Hero section, featured products, and value propositions
- **Shop**: Product catalog with search and category filters
- **Product Details**: Individual product page with quantity selector
- **Cart**: Shopping cart with quantity management
- **Checkout**: Order form with all 58 Algerian wilayas
- **About**: Company information and values
- **Contact**: Contact form and information
- **Order Confirmation**: Post-order success page

## Features in Detail

### Shopping Cart

- Add/remove items
- Update quantities
- Persistent storage (localStorage)
- Real-time total calculation

### Product Catalog

- 12 sample products (cakes, cookies, pastries)
- High-quality placeholder images
- Category filtering
- Search functionality
- Featured products section

### Checkout

- Complete delivery form
- All 58 Algerian wilayas dropdown
- Order summary
- Form validation

## Customization

### Colors

Edit the color scheme in `tailwind.config.ts`:

- Primary: Pink shades
- Cream: Cream/beige shades
- Brown: Brown shades

### Products

Update products in `src/data/products.ts`

### Wilayas

Update wilayas in `src/data/wilayas.ts`

## Build for Production

```bash
npm run build
npm start
```

## License

This project is created for 7ally_ad dessert brand.

---

Made with ❤️ for sweet lovers across Algeria
