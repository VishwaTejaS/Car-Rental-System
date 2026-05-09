-- Car Rental System - MySQL Database Script
-- Create database and tables with sample data

-- Create Database
CREATE DATABASE IF NOT EXISTS Car_Rental_System;
USE Car_Rental_System;

-- Create Users Table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    role VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create Cars Table
CREATE TABLE IF NOT EXISTS cars (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    model VARCHAR(255) NOT NULL,
    type VARCHAR(100) NOT NULL,
    price_per_day DOUBLE NOT NULL,
    license_plate VARCHAR(50) UNIQUE NOT NULL,
    year INT NOT NULL,
    available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create Bookings Table
CREATE TABLE IF NOT EXISTS bookings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    car_id BIGINT NOT NULL,
    customer_id BIGINT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    total_price DOUBLE NOT NULL,
    status VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (car_id) REFERENCES cars(id),
    FOREIGN KEY (customer_id) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create Indexes for Better Performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_cars_license_plate ON cars(license_plate);
CREATE INDEX idx_bookings_car_id ON bookings(car_id);
CREATE INDEX idx_bookings_customer_id ON bookings(customer_id);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_dates ON bookings(start_date, end_date);

-- ============================================
-- INSERT SAMPLE DATA
-- ============================================

-- Insert Admin User
INSERT INTO users (name, email, password, phone, role) VALUES
('Admin User', 'admin@carrental.com', 'admin123', '1-800-ADMIN', 'ADMIN');

-- Insert Sample Customers
INSERT INTO users (name, email, password, phone, role) VALUES
('John Doe', 'test@customer.com', 'password123', '555-0101', 'CUSTOMER'),
('Jane Smith', 'jane@customer.com', 'password456', '555-0102', 'CUSTOMER'),
('Bob Johnson', 'bob@customer.com', 'password789', '555-0103', 'CUSTOMER'),
('Alice Williams', 'alice@customer.com', 'passabc123', '555-0104', 'CUSTOMER');

-- Insert Sample Cars
INSERT INTO cars (name, model, type, price_per_day, license_plate, year) VALUES
('Toyota', 'Camry', 'sedan', 59.99, 'ABC123', 2023),
('Honda', 'Civic', 'sedan', 49.99, 'XYZ789', 2023),
('Ford', 'Escape', 'suv', 79.99, 'SUV001', 2022),
('Chevrolet', 'Trax', 'suv', 69.99, 'SUV002', 2022),
('BMW', '3 Series', 'sedan', 99.99, 'BMW001', 2023),
('Tesla', 'Model 3', 'sedan', 129.99, 'TESLA01', 2023),
('Hyundai', 'Elantra', 'sedan', 44.99, 'HYU001', 2022),
('Kia', 'Sportage', 'suv', 74.99, 'KIA001', 2023),
('Mazda', 'CX-5', 'suv', 69.99, 'MAZDA01', 2023),
('Volkswagen', 'Jetta', 'sedan', 54.99, 'VW001', 2022);

-- Insert Sample Bookings
INSERT INTO bookings (car_id, customer_id, start_date, end_date, total_price, status) VALUES
(1, 1, DATE_ADD(CURDATE(), INTERVAL 5 DAY), DATE_ADD(CURDATE(), INTERVAL 8 DAY), 179.97, 'ACTIVE'),
(2, 2, DATE_ADD(CURDATE(), INTERVAL 10 DAY), DATE_ADD(CURDATE(), INTERVAL 15 DAY), 249.95, 'ACTIVE'),
(3, 3, DATE_ADD(CURDATE(), INTERVAL 7 DAY), DATE_ADD(CURDATE(), INTERVAL 10 DAY), 239.97, 'ACTIVE'),
(4, 4, DATE_ADD(CURDATE(), INTERVAL 3 DAY), DATE_ADD(CURDATE(), INTERVAL 7 DAY), 279.96, 'ACTIVE'),
(1, 1, DATE_SUB(CURDATE(), INTERVAL 20 DAY), DATE_SUB(CURDATE(), INTERVAL 15 DAY), 299.95, 'COMPLETED'),
(5, 2, DATE_SUB(CURDATE(), INTERVAL 10 DAY), DATE_SUB(CURDATE(), INTERVAL 8 DAY), 199.98, 'COMPLETED');

-- Display all data to verify
SELECT '=== USERS ===' as '';
SELECT * FROM users;

SELECT '=== CARS ===' as '';
SELECT * FROM cars;

SELECT '=== BOOKINGS ===' as '';
SELECT * FROM bookings;

-- Display statistics
SELECT 
    CONCAT('Total Users: ', COUNT(*)) as stat 
FROM users;

SELECT 
    CONCAT('Total Cars: ', COUNT(*)) as stat 
FROM cars;

SELECT 
    CONCAT('Total Bookings: ', COUNT(*)) as stat 
FROM bookings;
