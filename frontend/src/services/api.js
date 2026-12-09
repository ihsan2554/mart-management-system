import axios from "axios";

// Update this if your backend folder name/path in htdocs is different.
const BASE_URL = "http://localhost/mart_api";

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // required so PHP session cookie is sent
});

export const API = {
  base: BASE_URL,
  uploads: (path) => `${BASE_URL}/${path}`,

  // Auth
  login: (data) => api.post("/api/auth/login.php", data),
  logout: () => api.post("/api/auth/logout.php"),
  checkSession: () => api.get("/api/auth/check_session.php"),
  changePassword: (data) => api.post("/api/auth/change_password.php", data),

  // Dashboard
  getStats: () => api.get("/api/dashboard/stats.php"),
  getCharts: () => api.get("/api/dashboard/charts.php"),

  // Products
  getProducts: (params) => api.get("/api/products/get_products.php", { params }),
  getProduct: (id) => api.get("/api/products/get_product.php", { params: { id } }),
  addProduct: (formData) => api.post("/api/products/add_product.php", formData),
  updateProduct: (formData) => api.post("/api/products/update_product.php", formData),
  deleteProduct: (id) => api.post("/api/products/delete_product.php", { id }),

  // Categories
  getCategories: () => api.get("/api/categories/get_categories.php"),
  addCategory: (data) => api.post("/api/categories/add_category.php", data),
  updateCategory: (data) => api.post("/api/categories/update_category.php", data),
  deleteCategory: (id) => api.post("/api/categories/delete_category.php", { id }),

  // Suppliers
  getSuppliers: () => api.get("/api/suppliers/get_suppliers.php"),
  addSupplier: (data) => api.post("/api/suppliers/add_supplier.php", data),
  updateSupplier: (data) => api.post("/api/suppliers/update_supplier.php", data),
  deleteSupplier: (id) => api.post("/api/suppliers/delete_supplier.php", { id }),
  getSupplierDetails: (id) => api.get("/api/suppliers/get_supplier_details.php", { params: { id } }),

  // Customers
  getCustomers: () => api.get("/api/customers/get_customers.php"),
  addCustomer: (data) => api.post("/api/customers/add_customer.php", data),
  updateCustomer: (data) => api.post("/api/customers/update_customer.php", data),
  deleteCustomer: (id) => api.post("/api/customers/delete_customer.php", { id }),

  // Inventory
  stockIn: (data) => api.post("/api/inventory/stock_in.php", data),
  stockOut: (data) => api.post("/api/inventory/stock_out.php", data),
  getStockHistory: (product_id) => api.get("/api/inventory/get_stock_history.php", { params: { product_id } }),
  getLowStock: () => api.get("/api/inventory/low_stock.php"),
  getOutOfStock: () => api.get("/api/inventory/out_of_stock.php"),
  getExpiryCenter: () => api.get("/api/inventory/expiry_center.php"),
  sendReorder: (product_id) => api.post("/api/inventory/reorder.php", { product_id }),

  // POS / Sales
  posSearchProducts: (q) => api.get("/api/pos/search_products.php", { params: { q } }),
  createSale: (data) => api.post("/api/pos/create_sale.php", data),
  getInvoice: (sale_id) => api.get("/api/pos/get_invoice.php", { params: { sale_id } }),
  getSales: () => api.get("/api/sales/get_sales.php"),
  getSaleDetails: (id) => api.get("/api/sales/get_sale_details.php", { params: { id } }),
  deleteSale: (id) => api.post("/api/sales/delete_sale.php", { id }),

  // Employees
  getEmployees: () => api.get("/api/employees/get_employees.php"),
  addEmployee: (data) => api.post("/api/employees/add_employee.php", data),
  updateEmployee: (data) => api.post("/api/employees/update_employee.php", data),
  deleteEmployee: (id) => api.post("/api/employees/delete_employee.php", { id }),

  // Purchases
  getPurchases: () => api.get("/api/purchases/get_purchases.php"),
  getPurchaseDetails: (id) => api.get("/api/purchases/get_purchase_details.php", { params: { id } }),
  createPurchase: (data) => api.post("/api/purchases/create_purchase.php", data),
  receivePurchase: (id) => api.post("/api/purchases/receive_purchase.php", { id }),
  cancelPurchase: (id) => api.post("/api/purchases/cancel_purchase.php", { id }),

  // Reports
  getSalesReport: (from, to) => api.get("/api/reports/sales_report.php", { params: { from, to } }),
  getProductReport: () => api.get("/api/reports/product_report.php"),
  getInventoryReport: () => api.get("/api/reports/inventory_report.php"),
  getCustomerReport: () => api.get("/api/reports/customer_report.php"),
  getSupplierReport: () => api.get("/api/reports/supplier_report.php"),

  // Notifications
  getNotifications: () => api.get("/api/notifications/get_notifications.php"),
  markNotificationRead: (id) => api.post("/api/notifications/mark_read.php", { id }),
  deleteNotification: (id) => api.post("/api/notifications/delete_notification.php", { id }),

  // Settings
  getSettings: () => api.get("/api/settings/get_settings.php"),
  updateSettings: (data) => api.post("/api/settings/update_settings.php", data),
};

export default api;
