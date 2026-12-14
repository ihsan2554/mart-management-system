<h1 align="center">🛒 Mart Management System</h1>

<p align="center">
  Retail management web app for supermarkets and small marts. It handles cashier checkout, stock control, supplier purchasing, reports and staff accounts in one place.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/PHP-8+-777BB4?style=for-the-badge&logo=php&logoColor=white" />
  <img src="https://img.shields.io/badge/MySQL-Database-4479A1?style=for-the-badge&logo=mysql&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-Styling-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
</p>

---

## ⚙️ Tech Stack

**Tech stack:** React 19 + Vite + Tailwind CSS · PHP 8+ (MySQLi REST API) · MySQL

---

## ✨ Features

| Feature | Description |
|---|---|
| 🛒 **POS** | Search by name, SKU or barcode, pay by Cash, Card or Online, automatic tax, transaction-safe checkout, printable / PDF invoice |
| 📦 **Products & Categories** | Full CRUD with image upload and automatic stock status (Healthy, Low Stock, Out Of Stock, Expired) |
| 📊 **Inventory** | Low stock, out of stock and expiry center, stock in / out history, one-click reorder |
| 🧾 **Purchases** | Create supplier orders, receive them to update stock, or cancel them |
| 🤝 **Suppliers & Customers** | Contact records linked to purchases and sales |
| 📈 **Dashboard & Reports** | Live stats and charts, plus sales, product, inventory, customer and supplier reports with CSV / PDF export |
| 🔔 **Extras** | CODE128 barcode labels, notifications, dark mode, change password |

---

## 👥 User Roles

| Role | Access |
|---|---|
| **Admin** | Full access, plus employee management, store settings and deleting sales |
| **Employee** | Daily operations: POS, sales, products, inventory, purchases, suppliers, customers and reports |

---

## 💻 Requirements

- XAMPP (Apache + MySQL + PHP 8+)
- Node.js 20.19+ (or 22.12+) and npm
- A modern browser

---

## 🚀 Setup

### 🔹 Backend

1. Copy the `backend` folder into `xampp/htdocs/` and rename it to `mart_api`. Then create the folder `mart_api/uploads/products/` for product images.
2. Start **Apache** and **MySQL** in XAMPP.
3. In phpMyAdmin, import `database/mart_management.sql`. It recreates the `mart_management` database with sample data, so existing data will be reset.
4. Check the credentials in `backend/config/database.php` (default: `root`, empty password).

### 🔹 Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The API address is set in `frontend/src/services/api.js` (default: `http://localhost/mart_api`).

> The API only accepts requests from port `5173` or `3000`. If Vite starts on another port because 5173 is busy, close the other process and run it again.

### 🔐 Default accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@mart.com | admin123 |
| Employee | employee@mart.com | employee123 |

> If login fails because of a bcrypt mismatch, open `http://localhost/mart_api/utils/generate_hash.php` and paste the new hashes into the `password` column of the `users` table.

---

## 📁 Project Structure

```text
Mart-Management-System/
├── frontend/                 React + Vite app
│   └── src/                  pages, components, routes, services, utils
├── backend/                  PHP REST API (MySQLi)
│   ├── api/                  one folder per module
│   ├── config/               database.php
│   ├── middleware/           auth.php
│   └── utils/                response.php, generate_hash.php
├── database/
│   └── mart_management.sql   schema + sample data
└── API_DOCUMENTATION.md      endpoint list
```

See [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for all endpoints.

---

## 📸 Screenshots

### 🔑 Login
<p align="center">
  <img src="frontend/public/k1.png" alt="Login" width="85%" />
</p>

### 📊 Dashboard
<p align="center">
  <img src="frontend/public/k2.png" alt="Dashboard" width="85%" />
</p>

### 📦 Products
<p align="center">
  <img src="frontend/public/k3.png" alt="Products" width="85%" />
</p>

### 🗂️ Categories
<p align="center">
  <img src="frontend/public/k4.png" alt="Categories" width="85%" />
</p>

### 🛒 POS
<p align="center">
  <img src="frontend/public/k5.png" alt="POS" width="85%" />
</p>

### 📈 Reports
<p align="center">
  <img src="frontend/public/k6.png" alt="Reports" width="85%" />
</p>

---

## 👨‍💻 Author

**Ihsan Maulana**

GitHub: [@ihsan2554](https://github.com/ihsan2554)

---

## 📄 License

This project is for learning and portfolio purposes.
