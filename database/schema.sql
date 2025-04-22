CREATE DATABASE borneobliss;

USE borneobliss;

CREATE TABLE admins (
    admin_id INT AUTO_INCREMENT PRIMARY KEY,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(100),
    phone VARCHAR(20),
    email VARCHAR(100),
    country VARCHAR(50),
    company_name VARCHAR(100),
    business_reg_number VARCHAR(100),
    account_manager VARCHAR(100),
    is_admin TINYINT(1),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    registration_id INT(11) NOT NULL,
    profile_picture VARCHAR(255),
    travel_interest VARCHAR(100),
    business_type VARCHAR(100),
    description VARCHAR(100)
);

CREATE TABLE bookings (
    booking_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT(11) NOT NULL,
    tour_id INT(11) NOT NULL,
    status ENUM('pending', 'confirmed', 'cancelled', 'conplete') NULL,
    booking_date DATETIME NULL DEFAULT CURRENT_TIMESTAMP,
    ticket_count INT(11) NOT NULL,
    check_in_date DATETIME NOT NULL,
    check_out_date DATETIME NOT NULL,
    bulk_order TINYINT(1) DEFAULT 0
);
CREATE TABLE feedbacks (
    feedback_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT(11) NOT NULL,
    tour_id INT(11) NOT NULL,
    rating INT(11),
    comment TEXT,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE payments (
    payment_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT(11) NOT NULL,
    booking_id INT(11) NOT NULL,
    amount  DECIMAL(10,2),
    status ENUM('pending', 'confirmed', 'cancelled', 'complete'),
    transaction_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    payment_date DATE,
    payment_proof VARCHAR(255)
);
CREATE TABLE registrations (
    registration_id INT AUTO_INCREMENT PRIMARY KEY,
    account_type INT(11) NOT NULL,
    registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE tours (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    image_path VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
