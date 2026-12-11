# Mumbai Home Decor

A modern home decor storefront for Mumbai-focused interiors, offering curated furniture and decor collections for homes across the city.

## Features

- Browse a curated collection of furniture and home decor
- Explore products by category and style
- Responsive layout for mobile, tablet, and desktop
- Clear product details and visual presentation
- Simple and intuitive shopping experience

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm, yarn, or pnpm

### Installation

npm install


### Run locally

npm run dev


Open the local address shown in your terminal, typically `http://localhost:3000`.

## Project Structure

├── public/       # Static assets
├── src/          # Application source code
└── README.md


The actual structure may vary depending on the framework and implementation.

## Customization

Update branding, product data, images, and styles in the source files to match the catalog you want to showcase. Keep product images optimized for faster loading and use descriptive text for accessibility and SEO.

## Deployment

Build the project and deploy the generated output to a platform such as Vercel, Netlify, GitHub Pages, or a preferred hosting provider.

npm run build


## Bugs and Fixes
While implementing the shopping cart, I faced an issue with the quantity update functionality. The cart was not updating correctly when clicking the plus and minus buttons.

The issue was related to how the quantity value was passed from the Cart component to the update function. I initially passed the calculated quantity, while the parent function was expecting a quantity change value.

I fixed this by making both components use the same approach: passing the new quantity from the Cart component and updating the matching item using map() in the parent component.

I also used the functional updater form of setCart() to ensure state updates are based on the latest cart data, and used filter() for removing items and the spread operator for adding or updating items.

This helped me understand React props, lifting state up, and immutable state updates better.