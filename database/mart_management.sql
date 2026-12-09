-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Waktu pembuatan: 10 Des 2026 pada 00.07
-- Versi server: 10.11.19-MariaDB
-- Versi PHP: 8.3.37

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Basis data: `mart_management`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `categories`
--

CREATE TABLE `categories` (
  `id` int(11) NOT NULL,
  `category_name` varchar(100) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `status` enum('Active','Inactive') DEFAULT 'Active',
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `categories`
--

INSERT INTO `categories` (`id`, `category_name`, `description`, `image`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Grocery', 'Everyday grocery items', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-07 08:47:39'),
(2, 'Dairy', 'Milk and dairy products', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-07 08:47:39'),
(3, 'Beverages', 'Drinks and beverages', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-07 08:47:39'),
(4, 'Snacks', 'Chips and snacks', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-07 08:47:39'),
(5, 'Household', 'Household essentials', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-07 08:47:39'),
(6, 'Bakery', 'Fresh baked goods', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-07 08:47:39'),
(7, 'Personal Care', 'Hygiene and personal care items', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-07 08:47:39'),
(8, 'Frozen Foods', 'Frozen meals and ingredients', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-07 08:47:39');

-- --------------------------------------------------------

--
-- Struktur dari tabel `customers`
--

CREATE TABLE `customers` (
  `id` int(11) NOT NULL,
  `customer_name` varchar(100) NOT NULL,
  `phone` varchar(30) DEFAULT NULL,
  `email` varchar(150) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `customers`
--

INSERT INTO `customers` (`id`, `customer_name`, `phone`, `email`, `address`, `city`, `notes`, `created_at`, `updated_at`) VALUES
(1, 'Walk-in Customer', NULL, NULL, NULL, NULL, 'Default customer for POS sales without registration.', '2026-12-07 08:47:39', '2026-12-07 08:47:39'),
(2, 'Ali Raza', '+92-301-1111111', 'ali@example.com', 'Street 4, Susan Road', 'Faisalabad', 'Regular customer, prefers cash.', '2026-12-07 08:47:39', '2026-12-07 08:47:39'),
(3, 'Sara Khan', '+92-301-2222222', 'sara@example.com', 'DHA Phase 5', 'Lahore', 'Buys in bulk for a small cafe.', '2026-12-07 08:47:39', '2026-12-07 08:47:39'),
(4, 'Bilquis Fatima', '+92-301-3333333', 'bilquis@example.com', 'Gulshan-e-Iqbal', 'Karachi', NULL, '2026-12-07 08:47:39', '2026-12-07 08:47:39'),
(5, 'Zeeshan Tariq', '+92-301-4444444', 'zeeshan@example.com', 'Peoples Colony', 'Faisalabad', 'Prefers card payment.', '2026-12-07 08:47:39', '2026-12-07 08:47:39'),
(6, 'Mahnoor Ejaz', '+92-301-5555555', 'mahnoor@example.com', 'Johar Town', 'Lahore', NULL, '2026-12-07 08:47:39', '2026-12-07 08:47:39');

-- --------------------------------------------------------

--
-- Struktur dari tabel `discounts`
--

CREATE TABLE `discounts` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `discount_type` enum('Percentage','Fixed') NOT NULL,
  `discount_value` decimal(10,2) NOT NULL,
  `start_date` date DEFAULT NULL,
  `end_date` date DEFAULT NULL,
  `status` enum('Active','Inactive') DEFAULT 'Active',
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `discounts`
--

INSERT INTO `discounts` (`id`, `product_id`, `discount_type`, `discount_value`, `start_date`, `end_date`, `status`, `created_at`) VALUES
(1, 12, 'Percentage', 15.00, '2026-07-17', '2026-07-21', 'Active', '2026-12-07 08:47:40'),
(2, 15, 'Percentage', 20.00, '2026-07-16', '2026-07-20', 'Active', '2026-12-07 08:47:40');

-- --------------------------------------------------------

--
-- Struktur dari tabel `employees`
--

CREATE TABLE `employees` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `employee_code` varchar(30) NOT NULL,
  `full_name` varchar(100) NOT NULL,
  `profile_image` varchar(255) DEFAULT NULL,
  `phone` varchar(30) DEFAULT NULL,
  `email` varchar(150) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `salary` decimal(10,2) DEFAULT 0.00,
  `joining_date` date DEFAULT NULL,
  `status` enum('Active','Inactive') DEFAULT 'Active',
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `employees`
--

INSERT INTO `employees` (`id`, `user_id`, `employee_code`, `full_name`, `profile_image`, `phone`, `email`, `address`, `salary`, `joining_date`, `status`, `created_at`, `updated_at`) VALUES
(1, 2, 'EMP-001', 'John Cashier', NULL, '+92-300-1111111', 'employee@mart.com', 'Susan Road, Faisalabad', 35000.00, '2025-01-15', 'Active', '2026-12-07 08:47:40', '2026-12-07 08:47:40'),
(2, 3, 'EMP-002', 'Fatima Noor', NULL, '+92-300-7777777', 'fatima@mart.com', 'Model Town, Faisalabad', 32000.00, '2025-03-10', 'Active', '2026-12-07 08:47:40', '2026-12-07 08:47:40'),
(3, 4, 'EMP-003', 'Hamza Iqbal', NULL, '+92-300-8888888', 'hamza@mart.com', 'Peoples Colony, Faisalabad', 30000.00, '2025-06-01', 'Active', '2026-12-07 08:47:40', '2026-12-07 08:47:40');

-- --------------------------------------------------------

--
-- Struktur dari tabel `expiry_tracking`
--

CREATE TABLE `expiry_tracking` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `expiry_date` date NOT NULL,
  `quantity` int(11) NOT NULL,
  `estimated_loss` decimal(10,2) NOT NULL DEFAULT 0.00,
  `status` enum('Expired','Expiring Soon','Safe') DEFAULT 'Safe',
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `expiry_tracking`
--

INSERT INTO `expiry_tracking` (`id`, `product_id`, `expiry_date`, `quantity`, `estimated_loss`, `status`, `created_at`) VALUES
(1, 1, '2026-07-25', 4, 4.80, 'Expiring Soon', '2026-12-07 08:47:40'),
(2, 12, '2026-07-21', 6, 5.40, 'Expiring Soon', '2026-12-07 08:47:40'),
(3, 10, '2026-07-20', 0, 0.00, 'Expired', '2026-12-07 08:47:40'),
(4, 17, '2026-08-10', 28, 36.40, 'Safe', '2026-12-07 08:47:40');

-- --------------------------------------------------------

--
-- Struktur dari tabel `inventory_history`
--

CREATE TABLE `inventory_history` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `previous_quantity` int(11) NOT NULL,
  `quantity_changed` int(11) NOT NULL,
  `new_quantity` int(11) NOT NULL,
  `action_type` enum('Stock In','Stock Out','Sale','Purchase','Adjustment') NOT NULL,
  `reference_id` int(11) DEFAULT NULL,
  `performed_by` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `inventory_history`
--

INSERT INTO `inventory_history` (`id`, `product_id`, `previous_quantity`, `quantity_changed`, `new_quantity`, `action_type`, `reference_id`, `performed_by`, `created_at`) VALUES
(1, 1, 24, -20, 4, 'Sale', NULL, 1, '2026-12-07 08:47:40'),
(2, 10, 20, -20, 0, 'Sale', NULL, 2, '2026-12-07 08:47:40'),
(3, 15, 18, -15, 3, 'Sale', NULL, 1, '2026-12-07 08:47:40'),
(4, 23, 10, -2, 8, 'Adjustment', NULL, 1, '2026-12-07 08:47:40'),
(5, 5, 60, -1, 59, 'Sale', 7, 1, '2026-12-09 11:24:24'),
(6, 20, 200, -1, 199, 'Sale', 7, 1, '2026-12-09 11:24:24'),
(7, 11, 18, -1, 17, 'Sale', 7, 1, '2026-12-09 11:24:24'),
(8, 4, 40, -1, 39, 'Sale', 7, 1, '2026-12-09 11:24:24'),
(9, 3, 22, -1, 21, 'Sale', 7, 1, '2026-12-09 11:24:24'),
(10, 14, 65, -1, 64, 'Sale', 7, 1, '2026-12-09 11:24:24'),
(11, 5, 59, -1, 58, 'Sale', 8, 1, '2026-12-09 11:24:58'),
(12, 3, 21, -1, 20, 'Sale', 8, 1, '2026-12-09 11:24:58'),
(13, 7, 30, -1, 29, 'Sale', 8, 1, '2026-12-09 11:24:58'),
(14, 14, 64, -1, 63, 'Sale', 8, 1, '2026-12-09 11:24:58'),
(15, 21, 50, -1, 49, 'Sale', 8, 1, '2026-12-09 11:24:58'),
(16, 12, 6, -1, 5, 'Sale', 8, 1, '2026-12-09 11:24:58'),
(17, 1, 4, -1, 3, 'Sale', 8, 1, '2026-12-09 11:24:58'),
(18, 16, 85, -1, 84, 'Sale', 8, 1, '2026-12-09 11:24:58'),
(19, 5, 58, -1, 57, 'Sale', 9, 1, '2026-12-09 11:26:49'),
(20, 3, 20, -1, 19, 'Sale', 9, 1, '2026-12-09 11:26:49'),
(21, 6, 45, -1, 44, 'Sale', 9, 1, '2026-12-09 11:26:49'),
(22, 24, 60, -1, 59, 'Sale', 9, 1, '2026-12-09 11:26:49'),
(23, 9, 55, -1, 54, 'Sale', 9, 1, '2026-12-09 11:26:49'),
(24, 13, 120, -1, 119, 'Sale', 9, 1, '2026-12-09 11:26:49'),
(25, 8, 70, -1, 69, 'Sale', 9, 1, '2026-12-09 11:26:49'),
(26, 18, 150, -1, 149, 'Sale', 9, 1, '2026-12-09 11:26:49'),
(27, 22, 38, -1, 37, 'Sale', 9, 1, '2026-12-09 11:26:49'),
(28, 19, 40, -1, 39, 'Sale', 9, 1, '2026-12-09 11:26:49'),
(29, 13, 119, -1, 118, 'Sale', 10, 1, '2026-12-09 11:27:30'),
(30, 8, 69, -1, 68, 'Sale', 10, 1, '2026-12-09 11:27:30'),
(31, 15, 3, -1, 2, 'Sale', 10, 1, '2026-12-09 11:27:30'),
(32, 23, 8, -2, 6, 'Sale', 10, 1, '2026-12-09 11:27:30'),
(33, 17, 28, -1, 27, 'Sale', 10, 1, '2026-12-09 11:27:30');

-- --------------------------------------------------------

--
-- Struktur dari tabel `notifications`
--

CREATE TABLE `notifications` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `title` varchar(150) NOT NULL,
  `message` varchar(255) NOT NULL,
  `type` enum('Low Stock','Out Of Stock','Expiry','Purchase','Sales','System') NOT NULL,
  `is_read` tinyint(1) DEFAULT 0,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `notifications`
--

INSERT INTO `notifications` (`id`, `user_id`, `title`, `message`, `type`, `is_read`, `created_at`) VALUES
(2, 1, 'Out of Stock', 'White Bread is now unavailable.', 'Out Of Stock', 0, '2026-12-07 08:47:40'),
(3, 1, 'Expiry Alert', 'Chocolate Croissant expires within 7 days.', 'Expiry', 0, '2026-12-07 08:47:40'),
(6, 2, 'Low Stock Alert', 'Salted Peanuts 250g stock is below minimum level.', 'Low Stock', 0, '2026-12-07 08:47:40'),
(7, 1, 'Low Stock Alert', 'Chocolate Croissant stock is below minimum level.', 'Low Stock', 0, '2026-12-09 11:24:58'),
(8, 1, 'Low Stock Alert', 'Fresh Milk 1L stock is below minimum level.', 'Low Stock', 0, '2026-12-09 11:24:58'),
(9, 1, 'Low Stock Alert', 'Salted Peanuts 250g stock is below minimum level.', 'Low Stock', 0, '2026-12-09 11:27:30'),
(10, 1, 'Low Stock Alert', 'Shampoo 200ml stock is below minimum level.', 'Low Stock', 0, '2026-12-09 11:27:30');

-- --------------------------------------------------------

--
-- Struktur dari tabel `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `category_id` int(11) DEFAULT NULL,
  `supplier_id` int(11) DEFAULT NULL,
  `product_name` varchar(150) NOT NULL,
  `sku` varchar(50) NOT NULL,
  `barcode` varchar(50) NOT NULL,
  `brand` varchar(100) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `cost_price` decimal(10,2) NOT NULL DEFAULT 0.00,
  `selling_price` decimal(10,2) NOT NULL DEFAULT 0.00,
  `quantity` int(11) NOT NULL DEFAULT 0,
  `minimum_stock` int(11) NOT NULL DEFAULT 5,
  `unit` varchar(30) DEFAULT 'pcs',
  `manufacturing_date` date DEFAULT NULL,
  `expiry_date` date DEFAULT NULL,
  `description` text DEFAULT NULL,
  `status` enum('Active','Inactive') DEFAULT 'Active',
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `products`
--

INSERT INTO `products` (`id`, `category_id`, `supplier_id`, `product_name`, `sku`, `barcode`, `brand`, `image`, `cost_price`, `selling_price`, `quantity`, `minimum_stock`, `unit`, `manufacturing_date`, `expiry_date`, `description`, `status`, `created_at`, `updated_at`) VALUES
(1, 2, 2, 'Fresh Milk 1L', 'SKU-MILK-1L', 'BC1000000001', 'DairyPure', NULL, 1.20, 2.00, 3, 20, 'ltr', '2026-07-15', '2026-07-25', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-09 11:24:58'),
(2, 2, 2, 'Greek Yogurt 500g', 'SKU-YOG-500', 'BC1000000008', 'DairyPure', NULL, 1.80, 2.90, 35, 15, 'pcs', '2026-07-10', '2026-08-05', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-07 08:47:39'),
(3, 2, 2, 'Cheddar Cheese Block 200g', 'SKU-CHED-200', 'BC1000000009', 'DairyPure', NULL, 2.50, 3.90, 19, 10, 'pcs', '2026-06-20', '2026-12-20', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-09 11:26:49'),
(4, 2, 2, 'Butter 250g', 'SKU-BUTR-250', 'BC1000000010', 'DairyPure', NULL, 2.00, 3.20, 39, 15, 'pcs', '2026-06-01', '2026-11-01', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-09 11:24:24'),
(5, 1, 1, 'Basmati Rice 5kg', 'SKU-RICE-5KG', 'BC1000000002', 'Falak', NULL, 6.50, 9.00, 57, 15, 'bag', '2026-01-01', '2027-01-01', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-09 11:26:49'),
(6, 1, 1, 'White Flour 10kg', 'SKU-FLOUR-10KG', 'BC1000000011', 'Sunrise', NULL, 5.00, 7.50, 44, 12, 'bag', '2026-02-01', '2026-12-01', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-09 11:26:49'),
(7, 1, 1, 'Cooking Oil 5L', 'SKU-OIL-5L', 'BC1000000012', 'Dalda', NULL, 8.00, 11.50, 29, 10, 'btl', '2026-03-01', '2027-03-01', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-09 11:24:58'),
(8, 1, 1, 'Red Lentils 1kg', 'SKU-LENT-1KG', 'BC1000000013', 'Falak', NULL, 1.50, 2.30, 68, 20, 'bag', '2026-02-15', '2027-02-15', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-09 11:27:30'),
(9, 1, 1, 'Sugar 5kg', 'SKU-SUGAR-5KG', 'BC1000000014', 'Al-Arabia', NULL, 3.50, 5.00, 54, 15, 'bag', '2026-01-20', '2027-01-20', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-09 11:26:49'),
(10, 6, 4, 'White Bread', 'SKU-BREAD-01', 'BC1000000003', 'GoldenCrust', NULL, 0.60, 1.20, 0, 10, 'pcs', '2026-07-16', '2026-07-20', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-07 08:47:39'),
(11, 6, 4, 'Brown Bread', 'SKU-BREAD-02', 'BC1000000015', 'GoldenCrust', NULL, 0.70, 1.35, 17, 10, 'pcs', '2026-07-17', '2026-07-22', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-09 11:24:24'),
(12, 6, 4, 'Chocolate Croissant', 'SKU-CROIS-01', 'BC1000000016', 'GoldenCrust', NULL, 0.90, 1.60, 5, 10, 'pcs', '2026-07-17', '2026-07-21', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-09 11:24:58'),
(13, 4, 3, 'Potato Chips 150g', 'SKU-CHIPS-01', 'BC1000000004', 'Crispo', NULL, 0.80, 1.50, 118, 25, 'pcs', '2026-05-01', '2026-11-01', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-09 11:27:30'),
(14, 4, 3, 'Chocolate Cookies 200g', 'SKU-COOK-200', 'BC1000000017', 'SweetBite', NULL, 1.00, 1.80, 63, 20, 'pcs', '2026-04-15', '2026-10-15', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-09 11:24:58'),
(15, 4, 3, 'Salted Peanuts 250g', 'SKU-PEAN-250', 'BC1000000018', 'Crispo', NULL, 1.10, 1.90, 2, 15, 'pcs', '2026-04-01', '2026-10-01', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-09 11:27:30'),
(16, 3, 2, 'Cola Soft Drink 1.5L', 'SKU-COLA-15', 'BC1000000005', 'FizzUp', NULL, 0.90, 1.75, 84, 20, 'btl', '2026-04-01', '2026-12-01', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-09 11:24:58'),
(17, 3, 2, 'Orange Juice 1L', 'SKU-OJ-1L', 'BC1000000019', 'FreshSqueeze', NULL, 1.30, 2.20, 27, 15, 'btl', '2026-06-25', '2026-08-10', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-09 11:27:30'),
(18, 3, 2, 'Mineral Water 1.5L', 'SKU-WATER-15', 'BC1000000020', 'AquaPure', NULL, 0.30, 0.60, 149, 40, 'btl', '2026-01-01', '2027-06-01', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-09 11:26:49'),
(19, 3, 2, 'Green Tea Box (25 bags)', 'SKU-TEA-25', 'BC1000000021', 'Lipton', NULL, 1.60, 2.60, 39, 15, 'box', '2026-01-01', '2027-06-01', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-09 11:26:49'),
(20, 5, 3, 'Bath Soap', 'SKU-SOAP-01', 'BC1000000006', 'PureClean', NULL, 0.40, 0.90, 199, 30, 'pcs', '2026-01-01', '2028-01-01', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-09 11:24:24'),
(21, 5, 3, 'Dish Wash Liquid 500ml', 'SKU-DISH-500', 'BC1000000022', 'PureClean', NULL, 0.90, 1.60, 49, 20, 'btl', '2026-01-01', '2027-06-01', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-09 11:24:58'),
(22, 5, 3, 'Laundry Detergent 1kg', 'SKU-DET-1KG', 'BC1000000023', 'Surf', NULL, 2.20, 3.50, 37, 15, 'bag', '2026-01-01', '2027-12-01', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-09 11:26:49'),
(23, 7, 3, 'Shampoo 200ml', 'SKU-SHAMP-01', 'BC1000000007', 'SilkyHair', NULL, 1.50, 2.80, 6, 15, 'btl', '2026-02-01', '2027-06-01', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-09 11:27:30'),
(24, 7, 3, 'Toothpaste 100g', 'SKU-TOOTH-100', 'BC1000000024', 'FreshMint', NULL, 0.70, 1.30, 59, 20, 'pcs', '2026-01-01', '2027-12-01', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-09 11:26:49'),
(25, 8, 5, 'Frozen Chicken Nuggets 500g', 'SKU-NUGG-500', 'BC1000000025', 'ChillPack', NULL, 2.80, 4.20, 25, 12, 'pack', '2026-05-01', '2026-11-01', NULL, 'Active', '2026-12-07 08:47:39', '2026-12-07 08:47:39');

-- --------------------------------------------------------

--
-- Struktur dari tabel `purchases`
--

CREATE TABLE `purchases` (
  `id` int(11) NOT NULL,
  `purchase_number` varchar(50) NOT NULL,
  `supplier_id` int(11) DEFAULT NULL,
  `total_amount` decimal(10,2) NOT NULL DEFAULT 0.00,
  `payment_status` enum('Paid','Unpaid','Partial') DEFAULT 'Unpaid',
  `order_status` enum('Pending','Received','Cancelled') DEFAULT 'Pending',
  `created_by` int(11) DEFAULT NULL,
  `purchase_date` datetime DEFAULT current_timestamp(),
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `purchases`
--

INSERT INTO `purchases` (`id`, `purchase_number`, `supplier_id`, `total_amount`, `payment_status`, `order_status`, `created_by`, `purchase_date`, `created_at`) VALUES
(1, 'PO-20260701-AAA001', 1, 585.00, 'Paid', 'Received', 1, '2026-07-01 10:00:00', '2026-12-07 08:47:40'),
(2, 'PO-20260705-BBB002', 2, 210.00, 'Paid', 'Received', 1, '2026-07-05 11:30:00', '2026-12-07 08:47:40'),
(3, 'PO-20260718-CCC003', 3, 96.00, 'Unpaid', 'Pending', 1, '2026-07-18 09:15:00', '2026-12-07 08:47:40');

-- --------------------------------------------------------

--
-- Struktur dari tabel `purchase_items`
--

CREATE TABLE `purchase_items` (
  `id` int(11) NOT NULL,
  `purchase_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL,
  `purchase_price` decimal(10,2) NOT NULL,
  `total` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `purchase_items`
--

INSERT INTO `purchase_items` (`id`, `purchase_id`, `product_id`, `quantity`, `purchase_price`, `total`) VALUES
(1, 1, 5, 60, 6.50, 390.00),
(2, 1, 9, 55, 3.50, 192.50),
(3, 2, 1, 50, 1.20, 60.00),
(4, 2, 2, 35, 1.80, 63.00),
(5, 2, 16, 85, 0.90, 76.50),
(6, 3, 21, 40, 0.90, 36.00),
(7, 3, 23, 8, 1.50, 12.00),
(8, 3, 15, 40, 1.10, 44.00);

-- --------------------------------------------------------

--
-- Struktur dari tabel `reorder_requests`
--

CREATE TABLE `reorder_requests` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `supplier_id` int(11) DEFAULT NULL,
  `requested_quantity` int(11) NOT NULL,
  `status` enum('Pending','Approved','Received','Cancelled') DEFAULT 'Pending',
  `created_by` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Struktur dari tabel `sales`
--

CREATE TABLE `sales` (
  `id` int(11) NOT NULL,
  `invoice_number` varchar(50) NOT NULL,
  `customer_id` int(11) DEFAULT NULL,
  `employee_id` int(11) DEFAULT NULL,
  `subtotal` decimal(10,2) NOT NULL DEFAULT 0.00,
  `discount` decimal(10,2) NOT NULL DEFAULT 0.00,
  `tax` decimal(10,2) NOT NULL DEFAULT 0.00,
  `grand_total` decimal(10,2) NOT NULL DEFAULT 0.00,
  `payment_method` enum('Cash','Card','Online') DEFAULT 'Cash',
  `sale_date` datetime DEFAULT current_timestamp(),
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `sales`
--

INSERT INTO `sales` (`id`, `invoice_number`, `customer_id`, `employee_id`, `subtotal`, `discount`, `tax`, `grand_total`, `payment_method`, `sale_date`, `created_at`) VALUES
(7, 'INV-20261209-82199A', NULL, NULL, 20.15, 0.00, 1.01, 21.16, 'Cash', '2026-12-09 18:24:24', '2026-12-09 11:24:24'),
(8, 'INV-20261209-A99F0A', NULL, NULL, 33.15, 0.00, 1.66, 34.81, 'Cash', '2026-12-09 18:24:58', '2026-12-09 11:24:58'),
(9, 'INV-20261209-9CE68F', NULL, NULL, 37.20, 0.00, 1.86, 39.06, 'Cash', '2026-12-09 18:26:49', '2026-12-09 11:26:49'),
(10, 'INV-20261209-214A1F', NULL, NULL, 13.50, 0.00, 0.68, 14.18, 'Cash', '2026-12-09 18:27:30', '2026-12-09 11:27:30');

-- --------------------------------------------------------

--
-- Struktur dari tabel `sale_items`
--

CREATE TABLE `sale_items` (
  `id` int(11) NOT NULL,
  `sale_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `total` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `sale_items`
--

INSERT INTO `sale_items` (`id`, `sale_id`, `product_id`, `quantity`, `price`, `total`) VALUES
(22, 7, 5, 1, 9.00, 9.00),
(23, 7, 20, 1, 0.90, 0.90),
(24, 7, 11, 1, 1.35, 1.35),
(25, 7, 4, 1, 3.20, 3.20),
(26, 7, 3, 1, 3.90, 3.90),
(27, 7, 14, 1, 1.80, 1.80),
(28, 8, 5, 1, 9.00, 9.00),
(29, 8, 3, 1, 3.90, 3.90),
(30, 8, 7, 1, 11.50, 11.50),
(31, 8, 14, 1, 1.80, 1.80),
(32, 8, 21, 1, 1.60, 1.60),
(33, 8, 12, 1, 1.60, 1.60),
(34, 8, 1, 1, 2.00, 2.00),
(35, 8, 16, 1, 1.75, 1.75),
(36, 9, 5, 1, 9.00, 9.00),
(37, 9, 3, 1, 3.90, 3.90),
(38, 9, 6, 1, 7.50, 7.50),
(39, 9, 24, 1, 1.30, 1.30),
(40, 9, 9, 1, 5.00, 5.00),
(41, 9, 13, 1, 1.50, 1.50),
(42, 9, 8, 1, 2.30, 2.30),
(43, 9, 18, 1, 0.60, 0.60),
(44, 9, 22, 1, 3.50, 3.50),
(45, 9, 19, 1, 2.60, 2.60),
(46, 10, 13, 1, 1.50, 1.50),
(47, 10, 8, 1, 2.30, 2.30),
(48, 10, 15, 1, 1.90, 1.90),
(49, 10, 23, 2, 2.80, 5.60),
(50, 10, 17, 1, 2.20, 2.20);

-- --------------------------------------------------------

--
-- Struktur dari tabel `settings`
--

CREATE TABLE `settings` (
  `id` int(11) NOT NULL,
  `store_name` varchar(150) DEFAULT 'My Mart',
  `logo` varchar(255) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `phone` varchar(30) DEFAULT NULL,
  `email` varchar(150) DEFAULT NULL,
  `currency` varchar(10) DEFAULT 'PKR',
  `tax_rate` decimal(5,2) DEFAULT 5.00,
  `invoice_prefix` varchar(20) DEFAULT 'INV-',
  `theme` enum('Light','Dark') DEFAULT 'Light',
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `settings`
--

INSERT INTO `settings` (`id`, `store_name`, `logo`, `address`, `phone`, `email`, `currency`, `tax_rate`, `invoice_prefix`, `theme`, `created_at`, `updated_at`) VALUES
(1, 'My Mart', NULL, '123 Main Street, Faisalabad', '+92-300-0000000', 'store@mart.com', 'PKR', 5.00, 'INV-', 'Light', '2026-12-07 08:47:39', '2026-12-07 08:47:39');

-- --------------------------------------------------------

--
-- Struktur dari tabel `suppliers`
--

CREATE TABLE `suppliers` (
  `id` int(11) NOT NULL,
  `supplier_name` varchar(100) NOT NULL,
  `company_name` varchar(150) DEFAULT NULL,
  `phone` varchar(30) DEFAULT NULL,
  `email` varchar(150) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `country` varchar(100) DEFAULT NULL,
  `status` enum('Active','Inactive') DEFAULT 'Active',
  `notes` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `suppliers`
--

INSERT INTO `suppliers` (`id`, `supplier_name`, `company_name`, `phone`, `email`, `address`, `city`, `country`, `status`, `notes`, `created_at`, `updated_at`) VALUES
(1, 'Ahmed Raza', 'ABC Traders', '+92-300-2222222', 'abc@traders.com', 'Susan Road', 'Faisalabad', 'Pakistan', 'Active', 'Primary grocery and rice supplier.', '2026-12-07 08:47:39', '2026-12-07 08:47:39'),
(2, 'Bilal Sheikh', 'Fresh Foods Ltd', '+92-300-3333333', 'contact@freshfoods.com', 'Ferozepur Road', 'Lahore', 'Pakistan', 'Active', 'Dairy and beverages, weekly delivery.', '2026-12-07 08:47:39', '2026-12-07 08:47:39'),
(3, 'Kamran Malik', 'Daily Needs Supplier', '+92-300-4444444', 'sales@dailyneeds.com', 'Tariq Road', 'Karachi', 'Pakistan', 'Active', 'Household and personal care items.', '2026-12-07 08:47:39', '2026-12-07 08:47:39'),
(4, 'Hina Aslam', 'GoldenCrust Bakers', '+92-300-5555555', 'orders@goldencrust.com', 'Model Town', 'Faisalabad', 'Pakistan', 'Active', 'Fresh bakery items, daily delivery.', '2026-12-07 08:47:39', '2026-12-07 08:47:39'),
(5, 'Usman Farooq', 'ChillPack Frozen Foods', '+92-300-6666666', 'usman@chillpack.com', 'Cold Storage Zone', 'Lahore', 'Pakistan', 'Active', 'Frozen goods supplier, cold chain logistics.', '2026-12-07 08:47:39', '2026-12-07 08:47:39');

-- --------------------------------------------------------

--
-- Struktur dari tabel `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('Admin','Employee') NOT NULL DEFAULT 'Employee',
  `status` enum('Active','Inactive') NOT NULL DEFAULT 'Active',
  `last_login` datetime DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `status`, `last_login`, `created_at`, `updated_at`) VALUES
(1, 'Admin User', 'admin@mart.com', '$2b$10$r/Ie47mvcEku/DdcIGCZT.1ZVa.VQulQ2SValrj.Llg9orj8epP7e', 'Admin', 'Active', '2026-12-09 18:23:52', '2026-12-07 08:47:39', '2026-12-09 11:23:52'),
(2, 'John Cashier', 'employee@mart.com', '$2b$10$Nqsk61.G1RtL7qZ9shls4OQzfecUMQbV3UXznfGpGPOX6JbzK1is.', 'Employee', 'Active', '2026-12-10 06:02:41', '2026-12-07 08:47:39', '2026-12-09 23:02:41'),
(3, 'Fatima Noor', 'fatima@mart.com', '$2b$10$Nqsk61.G1RtL7qZ9shls4OQzfecUMQbV3UXznfGpGPOX6JbzK1is.', 'Employee', 'Active', NULL, '2026-12-07 08:47:39', '2026-12-07 08:47:39'),
(4, 'Hamza Iqbal', 'hamza@mart.com', '$2b$10$Nqsk61.G1RtL7qZ9shls4OQzfecUMQbV3UXznfGpGPOX6JbzK1is.', 'Employee', 'Active', NULL, '2026-12-07 08:47:39', '2026-12-07 08:47:39');

--
-- Indeks untuk tabel yang dibuang
--

--
-- Indeks untuk tabel `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`);

--
-- Indeks untuk tabel `customers`
--
ALTER TABLE `customers`
  ADD PRIMARY KEY (`id`);

--
-- Indeks untuk tabel `discounts`
--
ALTER TABLE `discounts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indeks untuk tabel `employees`
--
ALTER TABLE `employees`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `employee_code` (`employee_code`),
  ADD KEY `user_id` (`user_id`);

--
-- Indeks untuk tabel `expiry_tracking`
--
ALTER TABLE `expiry_tracking`
  ADD PRIMARY KEY (`id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indeks untuk tabel `inventory_history`
--
ALTER TABLE `inventory_history`
  ADD PRIMARY KEY (`id`),
  ADD KEY `product_id` (`product_id`),
  ADD KEY `performed_by` (`performed_by`);

--
-- Indeks untuk tabel `notifications`
--
ALTER TABLE `notifications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indeks untuk tabel `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `sku` (`sku`),
  ADD UNIQUE KEY `barcode` (`barcode`),
  ADD KEY `category_id` (`category_id`),
  ADD KEY `supplier_id` (`supplier_id`);

--
-- Indeks untuk tabel `purchases`
--
ALTER TABLE `purchases`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `purchase_number` (`purchase_number`),
  ADD KEY `supplier_id` (`supplier_id`),
  ADD KEY `created_by` (`created_by`);

--
-- Indeks untuk tabel `purchase_items`
--
ALTER TABLE `purchase_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `purchase_id` (`purchase_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indeks untuk tabel `reorder_requests`
--
ALTER TABLE `reorder_requests`
  ADD PRIMARY KEY (`id`),
  ADD KEY `product_id` (`product_id`),
  ADD KEY `supplier_id` (`supplier_id`);

--
-- Indeks untuk tabel `sales`
--
ALTER TABLE `sales`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `invoice_number` (`invoice_number`),
  ADD KEY `customer_id` (`customer_id`),
  ADD KEY `employee_id` (`employee_id`);

--
-- Indeks untuk tabel `sale_items`
--
ALTER TABLE `sale_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sale_id` (`sale_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indeks untuk tabel `settings`
--
ALTER TABLE `settings`
  ADD PRIMARY KEY (`id`);

--
-- Indeks untuk tabel `suppliers`
--
ALTER TABLE `suppliers`
  ADD PRIMARY KEY (`id`);

--
-- Indeks untuk tabel `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT untuk tabel yang dibuang
--

--
-- AUTO_INCREMENT untuk tabel `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT untuk tabel `customers`
--
ALTER TABLE `customers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT untuk tabel `discounts`
--
ALTER TABLE `discounts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT untuk tabel `employees`
--
ALTER TABLE `employees`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT untuk tabel `expiry_tracking`
--
ALTER TABLE `expiry_tracking`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT untuk tabel `inventory_history`
--
ALTER TABLE `inventory_history`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=34;

--
-- AUTO_INCREMENT untuk tabel `notifications`
--
ALTER TABLE `notifications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT untuk tabel `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT untuk tabel `purchases`
--
ALTER TABLE `purchases`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT untuk tabel `purchase_items`
--
ALTER TABLE `purchase_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT untuk tabel `reorder_requests`
--
ALTER TABLE `reorder_requests`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT untuk tabel `sales`
--
ALTER TABLE `sales`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT untuk tabel `sale_items`
--
ALTER TABLE `sale_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=51;

--
-- AUTO_INCREMENT untuk tabel `settings`
--
ALTER TABLE `settings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT untuk tabel `suppliers`
--
ALTER TABLE `suppliers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT untuk tabel `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- Ketidakleluasaan untuk tabel pelimpahan (Dumped Tables)
--

--
-- Ketidakleluasaan untuk tabel `discounts`
--
ALTER TABLE `discounts`
  ADD CONSTRAINT `discounts_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Ketidakleluasaan untuk tabel `employees`
--
ALTER TABLE `employees`
  ADD CONSTRAINT `employees_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Ketidakleluasaan untuk tabel `expiry_tracking`
--
ALTER TABLE `expiry_tracking`
  ADD CONSTRAINT `expiry_tracking_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Ketidakleluasaan untuk tabel `inventory_history`
--
ALTER TABLE `inventory_history`
  ADD CONSTRAINT `inventory_history_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `inventory_history_ibfk_2` FOREIGN KEY (`performed_by`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Ketidakleluasaan untuk tabel `notifications`
--
ALTER TABLE `notifications`
  ADD CONSTRAINT `notifications_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Ketidakleluasaan untuk tabel `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `products_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `products_ibfk_2` FOREIGN KEY (`supplier_id`) REFERENCES `suppliers` (`id`) ON DELETE SET NULL;

--
-- Ketidakleluasaan untuk tabel `purchases`
--
ALTER TABLE `purchases`
  ADD CONSTRAINT `purchases_ibfk_1` FOREIGN KEY (`supplier_id`) REFERENCES `suppliers` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `purchases_ibfk_2` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Ketidakleluasaan untuk tabel `purchase_items`
--
ALTER TABLE `purchase_items`
  ADD CONSTRAINT `purchase_items_ibfk_1` FOREIGN KEY (`purchase_id`) REFERENCES `purchases` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `purchase_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Ketidakleluasaan untuk tabel `reorder_requests`
--
ALTER TABLE `reorder_requests`
  ADD CONSTRAINT `reorder_requests_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `reorder_requests_ibfk_2` FOREIGN KEY (`supplier_id`) REFERENCES `suppliers` (`id`) ON DELETE SET NULL;

--
-- Ketidakleluasaan untuk tabel `sales`
--
ALTER TABLE `sales`
  ADD CONSTRAINT `sales_ibfk_1` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `sales_ibfk_2` FOREIGN KEY (`employee_id`) REFERENCES `employees` (`id`) ON DELETE SET NULL;

--
-- Ketidakleluasaan untuk tabel `sale_items`
--
ALTER TABLE `sale_items`
  ADD CONSTRAINT `sale_items_ibfk_1` FOREIGN KEY (`sale_id`) REFERENCES `sales` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `sale_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
