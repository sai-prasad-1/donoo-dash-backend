# DONOO - Quick Start Guide

## Setup in 5 Minutes

### 1. Install Dependencies
```bash
bun install
```

### 2. Start MongoDB
Make sure MongoDB is running on your machine:
```bash
# macOS/Linux
mongod

# Windows
"C:\Program Files\MongoDB\Server\<version>\bin\mongod.exe"
```

Or use MongoDB Atlas (cloud) and update the `.env.local` file.

### 3. Configure Environment
The `.env.local` file is already created with default settings:
```env
MONGODB_URI=mongodb://localhost:27017/donoo
NEXTAUTH_SECRET=your-super-secret-key-change-in-production
NEXTAUTH_URL=http://localhost:3000
```

### 4. Seed the Database
Populate with sample data including test users, ingredients, and meal kits:
```bash
bun run seed
```

This creates:
- **Admin User**: admin@donoo.com / admin123
- **Kitchen User**: kitchen@donoo.com / kitchen123
- **Customer User**: customer@donoo.com / customer123
- 10 sample ingredients
- 4 sample meal kits

### 5. Start Development Server
```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000)

## What to Try First

### As a Customer (customer@donoo.com / customer123)
1. Browse meal kits on the homepage
2. Add items to cart
3. Complete checkout with delivery details
4. View order in "My Account"

### As Kitchen Staff (kitchen@donoo.com / kitchen123)
1. Go to `/dashboard/kitchen`
2. View order queue
3. Click on an order to open packing interface
4. Mark items as packed with expiry dates
5. Complete the order (auto-deducts inventory)

### As Admin (admin@donoo.com / admin123)
1. Go to `/dashboard/admin`
2. View analytics dashboard
3. Create new meal kits
4. Manage ingredient inventory
5. View customer CRM data
6. Create additional kitchen users

## Key URLs

- **Homepage**: http://localhost:3000
- **Login**: http://localhost:3000/login
- **Register**: http://localhost:3000/register
- **Admin Dashboard**: http://localhost:3000/dashboard/admin
- **Kitchen Dashboard**: http://localhost:3000/dashboard/kitchen
- **My Account**: http://localhost:3000/account/orders

## System Architecture

```
┌─────────────┐
│   Customer  │ → Browse, Order, Track
└─────────────┘
       ↓
┌─────────────────────────────┐
│   Next.js Application       │
│   - API Routes              │
│   - NextAuth.js (Auth)      │
│   - Server Components       │
└─────────────────────────────┘
       ↓
┌─────────────────────────────┐
│   MongoDB Database          │
│   - Users & Auth            │
│   - Meal Kits & Ingredients │
│   - Orders & Checklists     │
│   - Customer CRM            │
└─────────────────────────────┘
```

## Database Collections

1. **users** - All users (customers, kitchen staff, admins)
2. **mealKits** - Available meal kits with ingredients
3. **ingredients** - Inventory with stock levels
4. **orders** - Customer orders with status tracking
5. **packingChecklists** - Kitchen packing workflows
6. **customers** - CRM data linked to user accounts

## Common Tasks

### Add a New Meal Kit
1. Login as admin
2. Go to Meal Kits page
3. Click "Add Meal Kit"
4. Fill in details and ingredients
5. Save and it appears on customer site

### Process an Order (Kitchen)
1. Order comes in from customer
2. Appears in Kitchen Dashboard
3. Click order to open packing interface
4. Check off each ingredient as packed
5. Add expiry dates for perishables
6. Mark as complete → inventory auto-updates

### Track Inventory
1. Admin Dashboard shows low stock alerts
2. Ingredients page shows all stock levels
3. Red highlight when below reorder level
4. Update quantities as needed

## Troubleshooting

### Can't connect to MongoDB
- Check MongoDB is running: `mongod --version`
- Verify connection string in `.env.local`
- Try: `mongodb://127.0.0.1:27017/donoo` instead

### Authentication not working
- Clear browser cookies
- Check NEXTAUTH_SECRET is set
- Restart dev server after .env changes

### Seed script fails
- Ensure MongoDB is running first
- Check no other process using port 27017
- Run `mongod` in a separate terminal

### Build errors
- Delete `.next` folder: `rm -rf .next` (or `Remove-Item .next -Recurse` in PowerShell)
- Clear node_modules: `rm -rf node_modules && bun install`
- Check Bun version: `bun --version` (should be latest)

## Production Deployment

1. Update environment variables for production
2. Use strong NEXTAUTH_SECRET: `openssl rand -base64 32`
3. Set up MongoDB Atlas for production database
4. Deploy to Vercel, Railway, or similar platform
5. Configure domain and SSL

## Need Help?

- Check the main README.md for detailed documentation
- Review code comments in key files
- MongoDB logs: Usually in `/var/log/mongodb/`
- Next.js docs: https://nextjs.org/docs

## Next Steps

- Add your own meal kits and ingredients
- Customize the design and branding
- Set up email notifications
- Integrate payment gateway
- Add more dietary filters
- Build mobile app version

Happy cooking! 🍳
