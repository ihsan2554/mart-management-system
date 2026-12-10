# Mart Management System

Retail management web app for supermarkets and small marts. It handles cashier checkout, stock control, supplier purchasing, reports and staff accounts in one place.

**Tech stack:** React 19 + Vite + Tailwind CSS · PHP 8+ (MySQLi REST API) · MySQL

---

## Features

- **POS** - search by name, SKU or barcode, pay by Cash, Card or Online, automatic tax, transaction-safe checkout, printable / PDF invoice
- **Products & Categories** - full CRUD with image upload and automatic stock status (Healthy, Low Stock, Out Of Stock, Expired)
- **Inventory** - low stock, out of stock and expiry center, stock in / out history, one-click reorder
- **Purchases** - create supplier orders, receive them to update stock, or cancel them
- **Suppliers & Customers** - contact records linked to purchases and sales
- **Dashboard & Reports** - live stats and charts, plus sales, product, inventory, customer and supplier reports with CSV / PDF export
- **Extras** - CODE128 barcode labels, notifications, dark mode, change password

---

## User Roles

| Role | Access |
|------|--------|
| **Admin** | Full access, plus employee management, store settings and deleting sales |
| **Employee** | Daily operations: POS, sales, products, inventory, purchases, suppliers, customers and reports |

---

## Requirements

- XAMPP (Apache + MySQL + PHP 8+)
- Node.js 20.19+ (or 22.12+) and npm
- A modern browser

---

## Setup

### Backend

1. Copy the `backend` folder into `xampp/htdocs/` and rename it to `mart_api`. Then create the folder `mart_api/uploads/products/` for product images.
2. Start **Apache** and **MySQL** in XAMPP.
3. In phpMyAdmin, import `database/mart_management.sql`. It recreates the `mart_management` database with sample data, so existing data will be reset.
4. Check the credentials in `backend/config/database.php` (default: `root`, empty password).

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The API address is set in `frontend/src/services/api.js` (default: `http://localhost/mart_api`).

> The API only accepts requests from port `5173` or `3000`. If Vite starts on another port because 5173 is busy, close the other process and run it again.

### Default accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@mart.com | admin123 |
| Employee | employee@mart.com | employee123 |

> If login fails because of a bcrypt mismatch, open `http://localhost/mart_api/utils/generate_hash.php` and paste the new hashes into the `password` column of the `users` table.

---

## Project Structure

```
Mart-Management-System/
├── frontend/              React + Vite app
│   └── src/               pages, components, routes, services, utils
├── backend/               PHP REST API (MySQLi)
│   ├── api/               one folder per module
│   ├── config/            database.php
│   ├── middleware/        auth.php
│   └── utils/             response.php, generate_hash.php
├── database/
│   └── mart_management.sql   schema + sample data
└── API_DOCUMENTATION.md   endpoint list
```

See [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for all endpoints.

---

## Screenshots

- **Login**

![Login](frontend/public/k1.png)

- **Dashboard**

![Dashboard](frontend/public/k2.png)

- **Products**

![Products](frontend/public/k3.png)

- **Categories**

![Categories](frontend/public/k4.png)

- **POS**

![POS](frontend/public/k5.png)

- **Reports**

![Reports](frontend/public/k6.png)

---

## Author

**Ihsan Maulana**
GitHub: [@ihsan2554](https://github.com/ihsan2554)

## License

This project is for learning and portfolio purposes.