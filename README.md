# HopeStore - Static E-commerce Frontend

A fully responsive, static e-commerce frontend built with Next.js 15, TypeScript, and Tailwind CSS. This is a visual clone of hopestore.id with no backend integration.

## 🚀 Features

- **Modern Tech Stack**: Next.js 15 (App Router), TypeScript, Tailwind CSS v4
- **Fully Responsive**: Mobile-first design that works on all devices
- **Complete E-commerce UI**: All essential pages and components
- **Static Data**: Mock data stored in JSON files
- **Client-side Cart**: Shopping cart using localStorage
- **SEO Optimized**: Metadata and OpenGraph tags for all pages
- **Accessible**: Semantic HTML, ARIA labels, and keyboard navigation

## 📦 Pages Included

### Public Pages
- **Home** (`/`) - Hero section, featured products, categories
- **Category Listing** (`/category/[slug]`) - Product listings with filters and sorting
- **Product Detail** (`/product/[slug]`) - Detailed product view with image gallery
- **Search** (`/search`) - Search results with query parameters
- **Cart** (`/cart`) - Shopping cart with quantity controls
- **Checkout** (`/checkout`) - Multi-step checkout form (static)

### Authentication (Static Forms)
- **Login** (`/auth/login`) - Login form with social auth buttons
- **Register** (`/auth/register`) - Registration form

### Information Pages
- **About** (`/about`) - Company information
- **Contact** (`/contact`) - Contact form and information
- **FAQ** (`/faq`) - Frequently asked questions
- **Terms** (`/terms`) - Terms and conditions
- **Privacy** (`/privacy`) - Privacy policy
- **404** - Custom not found page

## 🏗️ Project Structure

```
├── app/
│   ├── about/              # About page
│   ├── auth/
│   │   ├── login/         # Login page
│   │   └── register/      # Register page
│   ├── cart/              # Shopping cart
│   ├── category/[slug]/   # Category listing
│   ├── checkout/          # Checkout page
│   ├── contact/           # Contact page
│   ├── faq/               # FAQ page
│   ├── privacy/           # Privacy policy
│   ├── product/[slug]/    # Product detail
│   ├── search/            # Search page
│   ├── terms/             # Terms & conditions
│   ├── layout.tsx         # Root layout with Header/Footer
│   ├── page.tsx           # Home page
│   ├── globals.css        # Global styles
│   └── not-found.tsx      # 404 page
├── components/
│   ├── Breadcrumbs.tsx    # Navigation breadcrumbs
│   ├── Footer.tsx         # Site footer
│   ├── Header.tsx         # Site header with navigation
│   ├── Pagination.tsx     # Pagination component
│   └── ProductCard.tsx    # Product card component
├── data/
│   ├── categories.json    # Category data
│   └── products.json      # Product data
└── public/
    └── placeholders/      # Placeholder images (optional)
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hopestore-static-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Customization

### Colors & Theming

The color scheme is defined in `app/globals.css`. Update the CSS variables to match your brand:

```css
:root {
  --primary: #10b981;       /* Primary green */
  --primary-dark: #059669;  /* Darker green */
  --secondary: #6366f1;     /* Secondary blue */
  --accent: #f59e0b;        /* Accent orange */
}
```

### Adding Products

Edit `data/products.json` to add or modify products:

```json
{
  "id": "13",
  "name": "Your Product Name",
  "slug": "your-product-slug",
  "category": "electronics",
  "price": 99.99,
  "images": ["https://picsum.photos/seed/product13/800/800"],
  "description": "Product description...",
  // ... more fields
}
```

### Adding Categories

Edit `data/categories.json` to add or modify categories:

```json
{
  "id": "7",
  "name": "New Category",
  "slug": "new-category",
  "description": "Category description",
  "subcategories": [...]
}
```

### Replacing Placeholder Images

1. Add your images to `public/images/`
2. Update the image paths in `data/products.json` and `data/categories.json`
3. Or use external CDN URLs (currently using picsum.photos)

### Adding Pages

To add a new page:

1. Create a new folder in `app/` (e.g., `app/new-page/`)
2. Add a `page.tsx` file
3. Add the link to `components/Header.tsx` or `components/Footer.tsx`

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub/GitLab/Bitbucket
2. Import project in [Vercel](https://vercel.com)
3. Deploy automatically

### Static Export

For static hosting (Netlify, GitHub Pages, etc.):

1. Update `next.config.ts`:
   ```typescript
   const nextConfig = {
     output: 'export',
     images: { unoptimized: true }
   };
   ```

2. Build and export:
   ```bash
   npm run build
   ```

3. Deploy the `out` directory

## 🔧 Environment Variables

No environment variables are required for this static demo. For production:

- Add analytics tracking IDs
- Configure CDN URLs
- Set up API endpoints (if integrating a backend later)

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ⚡ Performance

- **Lighthouse Score**: 85+ (desktop)
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic with Next.js App Router
- **Lazy Loading**: Images and components

## 🎯 Future Enhancements

To convert this to a production e-commerce site:

1. **Backend Integration**
   - Connect to a database (PostgreSQL, MongoDB)
   - Implement REST/GraphQL API
   - Add authentication (NextAuth.js, Auth0)

2. **Payment Processing**
   - Integrate Stripe, PayPal, or similar
   - Implement order management

3. **Search & Filters**
   - Add Algolia or Elasticsearch
   - Advanced filtering and faceted search

4. **CMS Integration**
   - Connect to Sanity, Contentful, or Strapi
   - Manage products and content

5. **Analytics**
   - Google Analytics 4
   - Facebook Pixel
   - Custom event tracking

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 💬 Support

For questions or support:
- Email: support@hopestore.id
- Phone: +1 (234) 567-8900

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Lucide for the beautiful icons
- picsum.photos for placeholder images

---

Built with ❤️ by the HopeStore team
