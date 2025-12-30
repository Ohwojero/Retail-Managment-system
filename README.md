# InventoryOS - Enterprise Retail Inventory Management System

A modern, enterprise-grade inventory management platform built with Next.js 15, TypeScript, PostgreSQL, and Redis. Designed for supermarkets, boutiques, electronics stores, multi-warehouse retailers, and warehouse operations.

## Features

### Core Features
- **Product Catalog**: Manage products with variants (size, color, attributes)
- **Barcode/QR Code**: Generate and scan barcodes for inventory tracking
- **Stock Management**: Real-time stock levels across multiple warehouses
- **Purchase Orders**: Create, send, and receive purchase orders from suppliers
- **Warehouse Management**: Multi-warehouse support with stock transfers
- **User Roles & Permissions**: Admin, Manager, Staff, and Viewer roles

### Advanced Features
- **Stock Transfers**: Move inventory between warehouses
- **Cycle Counts**: Physical inventory verification and reconciliation
- **Low Stock Alerts**: Automatic alerts for items below reorder points
- **Reports & Analytics**: Inventory valuation, sales trends, supplier performance
- **Mobile Scanner**: QR/barcode scanning for receiving and stock counts
- **Audit Logging**: Complete history of all system changes

### Enterprise Features
- **Multi-warehouse Sync**: Real-time stock synchronization
- **Workflow Automation**: PO approvals and notifications
- **Advanced RBAC**: Role-based access control with granular permissions
- **API Integration**: RESTful APIs for third-party integrations
- **Scheduled Reports**: Auto-generated and emailed reports
- **Data Compliance**: Full audit trails and data retention policies

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **UI**: shadcn/ui, Tailwind CSS v4, Recharts
- **Backend**: Next.js API Routes, Server Actions
- **Database**: PostgreSQL with Prisma ORM
- **Caching**: Redis (Upstash)
- **Authentication**: JWT with NextAuth.js v5
- **File Storage**: Vercel Blob
- **Real-time**: Pusher WebSockets (optional)
- **Background Jobs**: BullMQ

## Project Structure

\`\`\`
retail-inventory-system/
├── app/
│   ├── layout.tsx
│   ├── page.tsx (landing)
│   ├── login/
│   ├── dashboard/
│   │   ├── page.tsx (dashboard)
│   │   ├── products/
│   │   ├── inventory/
│   │   ├── orders/
│   │   ├── warehouses/
│   │   ├── transfers/
│   │   ├── reports/
│   │   ├── scanner/
│   │   ├── settings/
│   │   └── integrations/
│   └── api/ (REST endpoints)
├── components/
│   ├── layout/ (sidebar, topnav)
│   ├── dashboard/
│   ├── products/
│   ├── inventory/
│   ├── orders/
│   ├── warehouses/
│   ├── scanner/
│   ├── reports/
│   ├── common/ (reusable components)
│   └── ui/ (shadcn components)
├── lib/
│   ├── auth.ts
│   ├── permissions.ts
│   ├── validators.ts
│   ├── cache-keys.ts
│   └── utils.ts
├── services/
│   ├── product.service.ts
│   ├── inventory.service.ts
│   ├── purchase-order.service.ts
│   └── warehouse.service.ts
├── hooks/
│   ├── useInventory.ts
│   ├── useProducts.ts
│   └── useAuth.ts
├── types/
│   └── index.ts
├── constants/
│   ├── permissions.ts
│   ├── status.ts
│   └── messages.ts
├── public/
├── scripts/
│   └── seed.ts
└── styles/
    └── globals.css
\`\`\`

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Redis (Upstash or local)

### Installation

1. **Clone the repository**
\`\`\`bash
git clone https://github.com/yourusername/retail-inventory-system.git
cd retail-inventory-system
\`\`\`

2. **Install dependencies**
\`\`\`bash
npm install
# or
pnpm install
\`\`\`

3. **Setup environment variables**
\`\`\`bash
cp .env.example .env.local
\`\`\`

Edit `.env.local` with your configuration:
\`\`\`env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/inventoryos"

# Redis
REDIS_URL="redis://localhost:6379"

# JWT
JWT_SECRET="your-super-secret-key-change-in-production"

# File Storage
BLOB_READ_WRITE_TOKEN="your-vercel-blob-token"

# Optional: Real-time updates
PUSHER_APP_ID="pusher-app-id"
PUSHER_KEY="pusher-key"
PUSHER_SECRET="pusher-secret"
PUSHER_CLUSTER="mt1"
\`\`\`

4. **Run database migrations**
\`\`\`bash
npm run db:migrate
\`\`\`

5. **Seed demo data (optional)**
\`\`\`bash
npm run db:seed
\`\`\`

6. **Start development server**
\`\`\`bash
npm run dev
\`\`\`

Visit `http://localhost:3000` and login with:
- Email: `admin@example.com`
- Password: `password123`

## Database Schema

### Core Tables
- `users` - User accounts and authentication
- `roles` - Role definitions with permissions
- `products` - Product catalog
- `product_variants` - Product variants (size, color, etc.)
- `product_images` - Product images and media
- `warehouses` - Warehouse/store locations
- `stock_levels` - Real-time inventory by warehouse
- `stock_movements` - Inventory history and transactions

### Business Tables
- `purchase_orders` - PO headers and line items
- `stock_transfers` - Inter-warehouse transfers
- `cycle_counts` - Physical inventory counts
- `sales` - Sales transactions
- `suppliers` - Vendor/supplier information

### Audit & Alerts
- `audit_logs` - System change history
- `alerts` - Low stock and expiry notifications
- `reports` - Generated reports and exports

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - Create account
- `POST /api/auth/logout` - Logout

### Products
- `GET /api/products` - List products (paginated)
- `POST /api/products` - Create product
- `PATCH /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `POST /api/products/:id/variants` - Add variant

### Inventory
- `GET /api/inventory` - List stock levels
- `PATCH /api/inventory/:id` - Update stock
- `POST /api/inventory/cycle-count` - Start cycle count

### Transfers
- `POST /api/transfers` - Create transfer
- `GET /api/transfers/:id` - Get transfer details
- `PATCH /api/transfers/:id` - Update transfer
- `POST /api/transfers/:id/receive` - Confirm receipt

### Purchase Orders
- `POST /api/purchase-orders` - Create PO
- `GET /api/purchase-orders/:id` - Get PO details
- `POST /api/purchase-orders/:id/receive` - Receive goods

### Warehouses
- `GET /api/warehouses` - List warehouses
- `POST /api/warehouses` - Create warehouse
- `GET /api/warehouses/:id/stock` - Warehouse stock

## User Roles & Permissions

| Feature | Admin | Manager | Staff | Viewer |
|---------|-------|---------|-------|--------|
| Dashboard | View, Export | View | View | View |
| Products | CRUD | Read, Create | Read | Read |
| Inventory | All | View All, Adjust | View Own | View |
| Transfers | CRUD | Create, Approve | Request | - |
| Orders | CRUD, Approve | Create, View | View | - |
| Warehouses | CRUD | View | View | - |
| Reports | All | Department | - | - |
| Users & Roles | CRUD | - | - | - |

## Deployment

### Deploy to Vercel

\`\`\`bash
# Push to GitHub
git push origin main

# Deploy via Vercel CLI
vercel --prod
\`\`\`

### Environment Variables on Vercel
Set all `.env.local` variables in Vercel project settings under Environment Variables.

### Database Backup Strategy
- Enable automated backups in PostgreSQL
- Use Vercel Blob for report exports
- Regular audit log exports for compliance

## Performance Optimization

### Caching Strategy
- **Products**: 1 hour cache
- **Stock Levels**: 5 minutes cache
- **Warehouses**: 1 day cache
- **User Permissions**: 30 minutes cache

### Database Optimization
- Indexed queries on frequently filtered columns
- Connection pooling via PgBouncer
- Query optimization for large datasets

### Frontend Optimization
- Server-side rendering for SEO
- Image optimization with Vercel
- Code splitting for faster page loads

## Monitoring & Observability

### Logging
- Server-side logging via Winston
- Client-side error tracking
- Audit logs for compliance

### Metrics
- Stock level trends
- Order fulfillment times
- System performance

### Alerts
- Low stock notifications
- Failed PO receipts
- System errors

## Security

- **Authentication**: JWT tokens with 7-day expiration
- **Passwords**: Argon2 hashing
- **Authorization**: Row-level security (RLS) in PostgreSQL
- **Data**: HTTPS only, encrypted at rest
- **Audit**: Complete change logging

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see LICENSE.md for details

## Support

For issues, questions, or suggestions:
- GitHub Issues: [Create an issue](https://github.com/yourusername/retail-inventory-system/issues)
- Documentation: [Read the docs](https://docs.inventoryos.app)
- Email: support@inventoryos.app

## Roadmap

- [ ] Mobile app (React Native)
- [ ] Advanced demand forecasting (ML)
- [ ] EDI integration for retailers
- [ ] Marketplace integrations
- [ ] Voice commands and AI assistant
- [ ] Advanced compliance reporting

---

Built with love for retail businesses. InventoryOS - Simplifying Inventory Management.
