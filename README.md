# Pastimes UK - Nostalgic E-commerce Store

A modern, full-stack e-commerce website for selling nostalgic products from the 2000s era. Built with Next.js, TypeScript, and Tailwind CSS.

## 🎯 Overview

Pastimes UK is a specialized online store that sells nostalgic treasures including:
- **LEGO sets** from the 2000s
- **Vintage toys** and action figures
- **Y2K fashion** and accessories
- **Collectibles** (Funko Pops, trading cards, etc.)
- **Rare finds** and discontinued items

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons

### Backend
- **Next.js API Routes** - Server-side API endpoints
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Stripe** - Payment processing
- **NextAuth.js** - Authentication

### Deployment
- **Vercel** - Hosting platform
- **MongoDB Atlas** - Cloud database

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- MongoDB Atlas account
- Stripe account (for payments)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pastimes-uk-store
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Edit `.env.local` with your actual values:
   ```env
   MONGODB_URI=your-mongodb-connection-string
   STRIPE_SECRET_KEY=your-stripe-secret-key
   STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
   NEXTAUTH_SECRET=your-nextauth-secret
   NEXTAUTH_URL=http://localhost:3000
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Authentication routes
│   ├── admin/             # Admin dashboard
│   ├── products/          # Product listing
│   ├── product/           # Individual product pages
│   ├── cart/              # Shopping cart
│   ├── checkout/          # Checkout process
│   ├── account/           # User account
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── layout/           # Layout components
│   ├── product/          # Product-related components
│   ├── cart/             # Cart components
│   ├── auth/             # Authentication components
│   └── admin/            # Admin components
├── lib/                  # Utility libraries
│   ├── models/           # Mongoose models
│   └── mongodb.ts        # Database connection
├── types/                # TypeScript type definitions
├── utils/                # Utility functions
└── hooks/                # Custom React hooks
```

## 🎨 Features

### ✅ Implemented
- **Responsive Design** - Mobile-first approach
- **Product Catalog** - Grid layout with filtering
- **Product Cards** - Image, price, condition, stock status
- **Navigation** - Header with search and cart
- **Hero Section** - Eye-catching homepage banner
- **Category Sections** - Organized product browsing
- **Featured Products** - Highlighted items
- **TypeScript Types** - Full type safety
- **MongoDB Models** - Product and User schemas

### 🚧 In Progress
- User authentication
- Shopping cart functionality
- Stripe payment integration
- Admin dashboard
- Product search and filtering
- Image upload functionality

### 📋 Planned
- Order management
- Email notifications
- Review system
- Wishlist functionality
- Social media integration
- SEO optimization

## 🎨 Design System

### Colors
- **Primary**: Orange (`#f97316`) - Nostalgic warmth
- **Secondary**: Purple (`#8b5cf6`) - Y2K aesthetic
- **Accent**: Blue (`#3b82f6`) - Trust and reliability
- **Neutral**: Gray scale for text and backgrounds

### Typography
- **Font**: Geist Sans (modern, clean)
- **Headings**: Bold weights for hierarchy
- **Body**: Regular weight for readability

### Components
- **Cards**: Rounded corners, subtle shadows
- **Buttons**: Gradient backgrounds, hover effects
- **Navigation**: Clean, minimal design
- **Forms**: Consistent styling with focus states

## 🛍️ E-commerce Features

### Product Management
- Product categories (Toys, Clothing, Collectibles, Rare Finds)
- Condition ratings (New, Like New, Good, Fair, Vintage)
- Stock management
- Featured product highlighting
- Image galleries

### User Experience
- Responsive product grid
- Quick add to cart
- Wishlist functionality
- Product filtering and search
- Category browsing

### Shopping Cart
- Persistent cart storage
- Quantity adjustments
- Price calculations
- Guest checkout option

## 🔧 Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript check
```

### Code Style
- **ESLint** for code linting
- **Prettier** for code formatting
- **TypeScript** for type safety
- **Tailwind CSS** for styling

## 🚀 Deployment

### Vercel Deployment
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Environment Variables
Make sure to set these in your production environment:
- `MONGODB_URI`
- `STRIPE_SECRET_KEY`
- `STRIPE_PUBLISHABLE_KEY`
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`

## 📱 Mobile Responsiveness

The site is fully responsive with:
- Mobile-first design approach
- Touch-friendly navigation
- Optimized product cards
- Responsive typography
- Flexible grid layouts

## 🔒 Security

- **Input validation** on all forms
- **CSRF protection** with NextAuth.js
- **Secure API routes** with proper authentication
- **Environment variable** protection
- **HTTPS enforcement** in production

## 📈 Performance

- **Next.js Image optimization**
- **Code splitting** with dynamic imports
- **Lazy loading** for images
- **Optimized fonts** with next/font
- **Minimal bundle size**

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, email support@pastimesuk.co.uk or create an issue in the repository.

---

**Built with ❤️ for nostalgic treasure hunters everywhere**
