# 💊 ParaPharmacie — Fullstack Ecommerce Platform

A premium, production-ready pharmacy ecommerce web application built with React, Node.js, Express, and MongoDB.

---

## 🚀 Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, Vite, Tailwind CSS v4, MUI Icons, Recharts |
| **Backend** | Node.js, Express 5, MongoDB Atlas, Mongoose 9 |
| **Auth** | JWT (jsonwebtoken), bcryptjs |
| **State** | React Context API + localStorage |
| **Notifications** | react-hot-toast |

---

## 📁 Project Structure

```
myproject/
├── frontend/               # React + Vite app
│   └── src/
│       ├── components/     # Navbar, Footer, ProductCard, CategoryCard, Loader
│       ├── context/        # AuthContext, CartContext, WishlistContext
│       ├── pages/          # Home, Products, ProductDetail, Cart, Checkout, Login, Register, Dashboard, Wishlist
│       └── pages/admin/    # AdminDashboard
│
└── backend/                # Express API
    ├── models/             # User, Product, Order (Mongoose schemas)
    ├── routes/             # auth, products, orders, categories, users
    ├── middleware/         # auth.js (JWT), admin.js (role guard)
    ├── .config/db.js       # MongoDB connection
    ├── server.js           # Entry point
    └── seed.js             # Database seeder
```

---

## ⚙️ Getting Started

### 1. Backend

```bash
cd backend
npm install
npm run dev        # Starts on http://localhost:5000
```

#### Seed the Database (first time only)
```bash
npm run seed
```
This creates **16 products** and an **admin account**:
```
Email:    admin@parapharmacie.ma
Password: Admin123!
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev        # Starts on http://localhost:5174
```

---

## 🔐 Environment Variables

The backend `.env` file (already configured):

```env
MONGO_URL=mongodb://...
JWT_SECRET=parapharmacie_super_secret_jwt_key_2024
JWT_EXPIRES_IN=7d
PORT=5000
```

---

## 🌐 API Endpoints

### Auth
| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/me` | Protected |
| PUT | `/api/auth/profile` | Protected |

### Products
| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/products` | Public |
| GET | `/api/products/:id` | Public |
| POST | `/api/products` | Admin |
| PUT | `/api/products/:id` | Admin |
| DELETE | `/api/products/:id` | Admin |
| POST | `/api/products/:id/reviews` | Protected |

### Orders
| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/orders` | Protected |
| GET | `/api/orders/my` | Protected |
| GET | `/api/orders` | Admin |
| PUT | `/api/orders/:id/status` | Admin |

### Users
| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/users` | Admin |
| PUT | `/api/users/:id/role` | Admin |

---

## 📄 Pages

| Route | Page | Access |
|---|---|---|
| `/` | Homepage | Public |
| `/products` | Product listing + filters | Public |
| `/products/:id` | Product detail + reviews | Public |
| `/cart` | Shopping cart | Public |
| `/checkout` | Multi-step checkout | Protected |
| `/login` | Login | Public |
| `/register` | Register | Public |
| `/dashboard` | User dashboard | Protected |
| `/wishlist` | Wishlist | Public |
| `/admin` | Admin dashboard | Admin |

---

## ✨ Features

- 🔍 **Search & Filters** — by name, category, price range, in-stock
- 🛒 **Cart** — persistent via localStorage, quantity management
- ❤️ **Wishlist** — save favorites, persistent
- 🔐 **JWT Auth** — secure login/register, protected routes
- 📦 **Order flow** — multi-step checkout with stock decrement
- 📊 **Admin Dashboard** — KPI stats, sales charts, product/order management
- 🌙 **Dark sidebar** admin layout, clean white main UI
- 📱 **Fully responsive** — mobile-first design
- ⭐ **Reviews** — per-product review submission

---

## 🎨 Design System

- **Primary:** Green 600 `#16a34a`
- **Font:** System font stack (Inter-like)
- **Cards:** `rounded-2xl`, soft shadow, white background
- **Icons:** Material UI (`@mui/icons-material`)
- **Charts:** Recharts (Area, Bar)

---

## 🛡️ Security

- Passwords hashed with **bcrypt** (12 rounds)
- JWT tokens expire in **7 days**
- Admin routes protected by role-based middleware
- CORS restricted to `http://localhost:5173`

---

*Built with ❤️ in Morocco*
