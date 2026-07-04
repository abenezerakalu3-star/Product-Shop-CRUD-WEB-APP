# ✨ Product Shop

A modern full-stack product management app built with React, Vite, Express, MongoDB, and Tailwind CSS. It lets users browse products, create new listings, update them, and delete them with a smooth and intuitive experience.

![Product Shop Banner](https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1400&q=80)

## 🚀 Features

- Beautiful product cards with image, title, price, and description
- Create, read, update, and delete products
- Fast and responsive UI powered by React + Vite
- RESTful API built with Express and MongoDB
- Toast notifications for user feedback
- Rate limiting and CORS support on the backend

## 🧱 Tech Stack

### Frontend
- React
- Vite
- Tailwind CSS
- React Router
- Axios
- React Hot Toast

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- express-rate-limit
- CORS
- Dotenv

## 📁 Project Structure

```bash
product-shop/
├── backend/
│   ├── src/
│   │   ├── app.js
│   │   ├── config/
│   │   ├── controller/
│   │   ├── model/
│   │   └── route/
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── lib/
│   │   ├── page/
│   │   └── App.jsx
│   └── package.json
└── README.md
```

## ⚙️ Installation

### 1) Clone the repository

```bash
git clone <your-repo-url>
cd product-shop
```

### 2) Setup the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URL=mongodb://127.0.0.1:27017/product-shop
CLIENT_URL=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

### 3) Setup the frontend

```bash
cd ../frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend app:

```bash
npm run dev
```

## 🛠️ API Endpoints

### Products
- `GET /api/product` – fetch all products
- `GET /api/product/:id` – fetch a single product
- `POST /api/product` – create a product
- `PUT /api/product/:id` – update a product
- `DELETE /api/product/:id` – delete a product

## 🌟 Demo Flow

1. Open the frontend in your browser.
2. View the product list on the home page.
3. Add a new product through the create form.
4. Update or delete products instantly.

## 🤝 Contributing

Contributions are welcome! If you want to improve the UI, add features, or fix issues, feel free to open a pull request.

## 📬 Contact

If you want to connect or discuss this project, feel free to reach out.

---

Made with love for building modern, elegant web experiences. 💖
