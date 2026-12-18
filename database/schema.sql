CREATE DATABASE IF NOT EXISTS rangrekha CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE rangrekha;

CREATE TABLE IF NOT EXISTS packages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  duration VARCHAR(80) NOT NULL,
  includes TEXT NOT NULL,
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS gallery (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  category ENUM('Bridal','Arabic','Traditional','Engagement','Feet','Guest') NOT NULL DEFAULT 'Bridal',
  image_url TEXT NOT NULL,
  description VARCHAR(255) DEFAULT '',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(120) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(160) DEFAULT NULL,
  event_type VARCHAR(80) NOT NULL,
  event_date DATE NOT NULL,
  event_time VARCHAR(40) DEFAULT NULL,
  venue VARCHAR(255) NOT NULL,
  package_id INT DEFAULT NULL,
  guests INT DEFAULT 1,
  message TEXT DEFAULT NULL,
  status ENUM('Pending','Confirmed','Rejected') NOT NULL DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_booking_package FOREIGN KEY (package_id) REFERENCES packages(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO packages (name, description, price, duration, includes, featured)
SELECT 'Royal Bridal', 'Detailed bridal mehendi for your special day.', 8500, '4–5 hours', 'Both hands up to elbows; feet up to ankles; personalized motifs', TRUE
WHERE NOT EXISTS (SELECT 1 FROM packages WHERE name='Royal Bridal');

INSERT INTO packages (name, description, price, duration, includes, featured)
SELECT 'Classic Bridal', 'Elegant traditional bridal patterns.', 5500, '3–4 hours', 'Both hands up to wrists; optional personalized initials', FALSE
WHERE NOT EXISTS (SELECT 1 FROM packages WHERE name='Classic Bridal');

INSERT INTO packages (name, description, price, duration, includes, featured)
SELECT 'Engagement Mehendi', 'Graceful designs for engagement celebrations.', 2500, '1.5–2 hours', 'Both hands; simple customized motifs', FALSE
WHERE NOT EXISTS (SELECT 1 FROM packages WHERE name='Engagement Mehendi');

INSERT INTO packages (name, description, price, duration, includes, featured)
SELECT 'Guest Mehendi', 'Beautiful quick designs for wedding guests.', 1500, 'Per hour', 'Guest designs; pricing can be adjusted by guest count', FALSE
WHERE NOT EXISTS (SELECT 1 FROM packages WHERE name='Guest Mehendi');

INSERT INTO gallery (title, category, image_url, description)
SELECT 'Intricate Bridal Hands', 'Bridal', 'https://images.unsplash.com/photo-1610173826608-bd1f53a3a5b0?auto=format&fit=crop&w=900&q=85', 'Detailed bridal henna inspiration'
WHERE NOT EXISTS (SELECT 1 FROM gallery WHERE title='Intricate Bridal Hands');
