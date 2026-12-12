# 🍕 Cravora – Restaurant Food Ordering App

A responsive food ordering web app where users can browse the menu, search and filter dishes, manage a cart and pay through Stripe Checkout.

Live demo : https://cravora-react-app-anishambad-one.vercel.app/

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-black?logo=vercel)](https://cravora-react-app-anishambad-one.vercel.app/)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-2-764ABC?logo=redux&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)

## ✨ Features

- Browse dishes by category
- Search dishes by name
- Add to cart, change quantity and remove items
- Sign up, log in and log out (JWT stored in an HTTP-only cookie)
- Password hashing with bcrypt
- OTP-based password reset (uses a Mailtrap test inbox)
- Online payment with Stripe Checkout
- Responsive layout for mobile and desktop

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, Redux Toolkit, React Router, Tailwind CSS, Axios |
| Backend | Node.js, Express |
| Database | MongoDB with Mongoose |
| Auth | JSON Web Tokens, bcrypt, cookie-parser |
| Services | Stripe (payments), Nodemailer (email) |
| Hosting | Vercel |

## 📁 Project Structure

```text
Cravora-React-App/
├── src/
│   ├── components/     # Reusable UI components
│   ├── redux/          # Store and slices (cart, auth, category, search)
│   ├── data/           # Menu data
│   ├── App.jsx         # Routes
│   └── main.jsx        # Entry point
├── server/
│   ├── controllers/    # Auth and cart logic
│   ├── middlewares/    # JWT verification
│   ├── models/         # User and Food schemas
│   ├── routes.js       # API routes
│   └── index.js        # Express server
└── vercel.json         # Deployment config
```

## 🚀 Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- A MongoDB connection string
- A Stripe secret key (use a test key)

### 1. Clone the repository

```bash
git clone https://github.com/anishambad/Cravora-React-App.git
cd Cravora-React-App
```

### 2. Install dependencies

```bash
npm install
cd server
npm install
```

### 3. Add environment variables

Create a `.env` file inside the `server` folder:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
STRIPE_SECRET_KEY=your_stripe_test_secret_key
CLIENT_URL=http://localhost:5173
```

### 4. Connect the frontend to the backend (local only)

Add this inside `defineConfig` in `vite.config.js`:

```js
server: {
  proxy: {
    "/api": "http://localhost:5000",
  },
},
```

### 5. Run the app

Terminal 1 (backend):

```bash
cd server
node index.js
```

Terminal 2 (frontend):

```bash
npm run dev
```

Open `http://localhost:5173`.

## 🔌 API Endpoints

All routes start with `/api`.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/signup` | Create an account |
| POST | `/login` | Log in |
| GET | `/logout` | Log out |
| GET | `/get-user` | Get the logged-in user |
| PUT | `/reset-password` | Send an OTP |
| PUT | `/verify-otp` | Set a new password |
| POST | `/add-to-cart/:id` | Add an item |
| GET | `/get-cart/:id` | Get the cart |
| PUT | `/increment-quantity/:id` | Increase quantity |
| PUT | `/decrement-quantity/:id` | Decrease quantity |
| DELETE | `/remove-from-cart/:id` | Remove an item |
| GET | `/checkout` | Start Stripe Checkout |
| GET | `/clear-cart` | Empty the cart |

## 🔮 Future Improvements

- Protect all cart routes with authentication
- Strengthen OTP verification and add expiry
- Add order history
- Manage the menu from the database

## 👨‍💻 Author

**Anish Ambad**

[GitHub](https://github.com/anishambad) · [LinkedIn](https://linkedin.com/in/anishambad)
