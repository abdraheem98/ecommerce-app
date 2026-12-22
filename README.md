# Northstar — Three-Tier E-Commerce Application

A learning-oriented e-commerce application with React, Express/Node.js and PostgreSQL. It includes JWT authentication, product catalogue/search, cart operations, checkout with stock updates, and order history.

## Project structure

```text
ecommerce-three-tier/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/
│   │   ├── middleware/auth.js
│   │   ├── routes/
│   │   ├── utils/asyncHandler.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/
    │   ├── components/
    │   ├── context/
    │   ├── pages/
    │   ├── App.jsx
    │   │   ├── main.jsx
    │   └── styles.css
    ├── index.html
    └── package.json
```

## Prerequisites

- Node.js 20 or later and npm
- PostgreSQL 15 or later
- A database named `ecommerce_db`

## 1. Configure PostgreSQL

Create a database:

```sql
CREATE DATABASE ecommerce_db;
```

## 2. Start the backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and set the PostgreSQL username/password and a strong JWT secret. Example:

```env
PORT=5000
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/ecommerce_db?schema=public"
JWT_SECRET="replace-with-a-long-random-secret"
JWT_EXPIRES_IN="1d"
CLIENT_ORIGIN="http://localhost:5173"
```

Then run:

```bash
npx prisma generate
npx prisma migrate dev --name init
npm run db:seed
npm run dev
```

Backend health endpoint: `http://localhost:5000/api/health`

## 3. Start the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

To use a different API address, create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

## API endpoints

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register customer |
| POST | `/api/auth/login` | Public | Login |
| GET | `/api/auth/me` | Authenticated | Current user |
| GET | `/api/products` | Public | List/search products |
| GET | `/api/products/categories` | Public | List categories |
| GET | `/api/products/:id` | Public | Product details |
| POST | `/api/products` | Admin | Create product |
| PATCH | `/api/products/:id` | Admin | Update product |
| DELETE | `/api/products/:id` | Admin | Deactivate product |
| GET | `/api/cart` | Authenticated | Read cart |
| POST | `/api/cart` | Authenticated | Add cart item |
| PATCH | `/api/cart/:itemId` | Authenticated | Change quantity |
| DELETE | `/api/cart/:itemId` | Authenticated | Remove item |
| POST | `/api/orders/checkout` | Authenticated | Place order |
| GET | `/api/orders` | Authenticated | Order history |
| GET | `/api/orders/:id` | Authenticated | Order details |

## Important learning notes

- The frontend calls the backend over HTTP; it never connects directly to PostgreSQL.
- The backend uses Prisma as its database access layer.
- Checkout uses a database transaction so order creation, stock decrement and cart clearing succeed or fail together.
- The seed script creates categories and sample products. It does not create an administrator account.
- To create an administrator for local development, register a user, then promote that account directly in PostgreSQL:

```sql
UPDATE "User" SET role = 'ADMIN' WHERE email = 'admin@example.com';
```

## Before production

This is a training starter, not a fully production-hardened commerce platform. Add payment-provider integration, email verification, password reset, rate limiting, audit logging, stronger request/response schemas, automated tests, image upload/storage, admin UI, and operational monitoring. Review token storage (the demo uses localStorage) and use secure cookie-based sessions or another appropriate production authentication design. Add order/payment idempotency and concurrency-safe inventory reservation before accepting real payments.
