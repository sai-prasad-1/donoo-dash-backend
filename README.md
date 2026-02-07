# DONOO - Healthy Meal Kit Platform

A complete meal kit e-commerce platform with customer website, admin dashboard, kitchen management system, and CRM features built with Next.js, MongoDB, NextAuth, and Tailwind CSS.

## Features

### Customer Website
- Browse and purchase healthy meal kits
- Shopping cart with real-time updates
- Order tracking with status timeline
- User account with order history
- Subscription management for recurring orders
- Responsive design for all devices

### Admin Dashboard
- Analytics overview (revenue, orders, customers)
- Meal kit management (CRUD operations)
- Ingredient inventory tracking with low stock alerts
- Order management and status updates
- Customer CRM with notes, tags, and profiles
- User management for kitchen staff

### Kitchen Dashboard
- Order queue for today's deliveries
- Detailed packing interface with checklists
- Track ingredients with quantities and expiry dates
- Photo upload capability for verification
- Progress tracking per order
- Automatic inventory deduction on completion

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: NextAuth.js (Credentials provider)
- **Styling**: Tailwind CSS v4
- **UI Components**: Custom components with shadcn/ui principles
- **Forms**: react-hook-form + zod validation
- **Icons**: Lucide React
- **Date Handling**: date-fns

## Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB installed and running locally (or MongoDB Atlas connection)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd dono-backend-dash
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:

Create a `.env.local` file in the root directory:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/donoo

# NextAuth
NEXTAUTH_SECRET=your-super-secret-key-change-in-production
NEXTAUTH_URL=http://localhost:3000
```

4. Start MongoDB (if running locally):
```bash
mongod
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Initial Setup

### Creating Admin User

1. First, register a regular account at `/register`
2. Open MongoDB and update the user's role:
```javascript
db.users.updateOne(
  { email: "your-admin@example.com" },
  { $set: { role: "admin" } }
)
```

Alternatively, use the Admin Dashboard's User Management page to create kitchen and admin users after you have an admin account.

### Adding Sample Data

After logging in as admin:

1. **Add Ingredients**: Go to Admin Dashboard > Ingredients
   - Add ingredients like "Chicken Breast", "Lettuce", "Tomatoes", etc.
   - Set stock quantities and reorder levels

2. **Create Meal Kits**: Go to Admin Dashboard > Meal Kits
   - Create meal kits with names, descriptions, prices
   - Assign ingredients with quantities

3. **Test Customer Flow**: 
   - Browse meal kits on the homepage
   - Add to cart and complete checkout
   - View orders in kitchen dashboard

## Project Structure

```
dono-backend-dash/
├── app/
│   ├── (auth)/              # Authentication pages
│   ├── (customer)/          # Customer-facing pages
│   ├── dashboard/           # Admin & Kitchen dashboards
│   ├── api/                 # API routes
│   └── unauthorized/        # Access denied page
├── components/
│   ├── customer/            # Customer UI components
│   ├── dashboard/           # Dashboard components
│   └── Providers.tsx        # App providers
├── contexts/
│   └── CartContext.tsx      # Shopping cart context
├── lib/
│   ├── models/              # Mongoose models
│   ├── auth.ts              # NextAuth configuration
│   ├── auth-helpers.ts      # Auth utility functions
│   ├── db.ts                # MongoDB connection
│   └── utils.ts             # Utility functions
└── types/                   # TypeScript type definitions
```

## User Roles

1. **Customer**: Browse meal kits, place orders, track deliveries
2. **Kitchen**: View orders, manage packing checklists
3. **Admin**: Full access to all features and management tools

## API Routes

- `/api/auth/[...nextauth]` - Authentication endpoints
- `/api/register` - User registration
- `/api/meal-kits` - Meal kit CRUD operations
- `/api/ingredients` - Ingredient management
- `/api/orders` - Order management
- `/api/customers` - Customer CRM data
- `/api/packing-checklists` - Kitchen packing operations

## Features in Detail

### Order Flow
1. Customer browses meal kits and adds to cart
2. Checkout with delivery details and optional subscription
3. Order appears in admin and kitchen dashboards
4. Kitchen staff packs order with detailed checklist
5. Inventory automatically deducted when marked complete
6. Customer can track order status in real-time

### Inventory Management
- Automatic deduction when orders are packed
- Low stock alerts on admin dashboard
- Reorder level tracking per ingredient
- Cost per unit for profitability analysis

### CRM Features
- Track total spent per customer
- Order history and patterns
- Custom tags and notes
- Subscription status management
- Loyalty points system (placeholder)

## Development

### Building for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## Security Considerations

- All passwords are hashed with bcrypt
- Role-based access control on all routes
- Session management with NextAuth JWT
- API routes protected with authentication checks
- Environment variables for sensitive data

## Future Enhancements

- Payment gateway integration (Stripe/Razorpay)
- Email/SMS notifications
- Advanced analytics and reporting
- Recipe cards with cooking instructions
- Rating and review system
- Multi-language support
- Mobile app

## License

Proprietary - All rights reserved

## Support

For questions or issues, please contact the development team.
