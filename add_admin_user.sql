-- Add admin user to the database
INSERT INTO Car_Rental_System.users (name, email, password, phone, role, created_at)
VALUES ('Admin User', 'admin@carrental.com', 'admin123', '+1-800-ADMIN', 'ADMIN', NOW())
ON DUPLICATE KEY UPDATE role='ADMIN';
