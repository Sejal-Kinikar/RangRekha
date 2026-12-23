-- phpMyAdmin SQL Dump
-- version 2.10.1
-- http://www.phpmyadmin.net
-- 
-- Host: localhost
-- Generation Time: Dec 21, 2026 at 04:11 PM
-- Server version: 5.0.41
-- PHP Version: 5.2.3

SET SQL_MODE="NO_AUTO_VALUE_ON_ZERO";

-- 
-- Database: `rangrekha`
-- 

-- --------------------------------------------------------

-- 
-- Table structure for table `admins`
-- 

CREATE TABLE `admins` (
  `id` int(11) NOT NULL auto_increment,
  `name` varchar(120) NOT NULL,
  `email` varchar(160) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL default CURRENT_TIMESTAMP,
  PRIMARY KEY  (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1 AUTO_INCREMENT=2 ;

-- 
-- Dumping data for table `admins`
-- 

INSERT INTO `admins` (`id`, `name`, `email`, `password_hash`, `created_at`) VALUES 
(1, 'Rang Rekha Admin', 'admin@rangrekha.com', '$2a$10$yPZTgM.54IX2EtuRxG4vKOQ99QT8S7CFUNbDoBpm1VG8xwfcT0YZ2', '2026-12-13 12:06:44');

-- --------------------------------------------------------

-- 
-- Table structure for table `bookings`
-- 

CREATE TABLE `bookings` (
  `id` int(11) NOT NULL auto_increment,
  `customer_name` varchar(120) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `email` varchar(160) default NULL,
  `event_type` varchar(80) NOT NULL,
  `event_date` date NOT NULL,
  `event_time` varchar(40) default NULL,
  `venue` varchar(255) NOT NULL,
  `package_id` int(11) default NULL,
  `guests` int(11) default '1',
  `message` text,
  `status` enum('Pending','Confirmed','Rejected') NOT NULL default 'Pending',
  `created_at` timestamp NOT NULL default CURRENT_TIMESTAMP,
  PRIMARY KEY  (`id`),
  KEY `fk_booking_package` (`package_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1 AUTO_INCREMENT=9 ;

-- 
-- Dumping data for table `bookings`
-- 

INSERT INTO `bookings` (`id`, `customer_name`, `phone`, `email`, `event_type`, `event_date`, `event_time`, `venue`, `package_id`, `guests`, `message`, `status`, `created_at`) VALUES 
(1, 'Sejal Kinikar', '1234567890', 'sejalkinikar20@gmail.com', 'Wedding / Bridal', '2026-12-12', '10', 'wxa', 1, 1, NULL, 'Confirmed', '2026-12-12 23:57:20'),
(2, 'Geeta', '123456789', 'g@gmail.com', 'Wedding / Bridal', '2026-12-13', '10', 'ghj', 2, 1, NULL, 'Confirmed', '2026-12-13 13:10:23'),
(3, 'sneha', '56784321', 'sneha@gmail.com', 'Wedding / Bridal', '2026-12-15', '9am', 'gfd', 1, 1, NULL, 'Confirmed', '2026-12-14 14:17:39'),
(4, 'efg', '1234567890', 'efg@gmail.com', 'Wedding / Bridal', '2026-12-17', '10', 'gfd', 2, 1, NULL, 'Confirmed', '2026-12-16 16:50:27'),
(5, 'www', '9852668533', 'ww@gmail.com', 'Other', '2026-12-25', '8', 'fgh', 3, 1, NULL, 'Pending', '2026-12-18 19:03:33'),
(6, 'dfghj', '7644856421', 'dfghj@gmail.com', 'Wedding / Bridal', '2026-12-26', '10', 'wxa', 2, 1, NULL, 'Pending', '2026-12-18 22:13:22'),
(7, 'Selenium Test', '9876543210', 'seleniumtest@example.com', 'Wedding / Bridal', '2027-01-15', '10:00 AM', 'Test Venue', 2, 2, 'Selenium testing booking', 'Pending', '2026-12-19 21:58:29'),
(8, 'Selenium Test', '9876543210', 'seleniumtest@example.com', 'Wedding / Bridal', '2027-01-15', '10:00 AM', 'Test Venue', 2, 2, 'Selenium testing booking', 'Confirmed', '2026-12-19 22:26:06');

-- --------------------------------------------------------

-- 
-- Table structure for table `gallery`
-- 

CREATE TABLE `gallery` (
  `id` int(11) NOT NULL auto_increment,
  `title` varchar(120) NOT NULL,
  `category` enum('Bridal','Arabic','Traditional','Engagement','Feet','Guest') NOT NULL default 'Bridal',
  `image_url` text NOT NULL,
  `description` varchar(255) default '',
  `created_at` timestamp NOT NULL default CURRENT_TIMESTAMP,
  `price` decimal(10,2) NOT NULL default '0.00',
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1 AUTO_INCREMENT=7 ;

-- 
-- Dumping data for table `gallery`
-- 

INSERT INTO `gallery` (`id`, `title`, `category`, `image_url`, `description`, `created_at`, `price`) VALUES 
(1, 'Bridal Design 1', 'Bridal', '/images/bridal1.jpg', 'Beautiful bridal design', '2026-12-19 10:43:08', 0.00),
(2, 'Bridal Design 2', 'Bridal', '/images/bridal2.jpg', 'Traditional bridal pattern', '2026-12-19 10:43:08', 0.00),
(3, 'Arabic Design 1', 'Arabic', '/images/arabic1.jpg', 'Elegant Arabic design', '2026-12-19 10:43:08', 0.00),
(4, 'Engagement Design', 'Engagement', '/images/engagement-mehendi.jpg', 'Engagement mehendi', '2026-12-19 10:43:08', 0.00),
(5, 'Feet Design', 'Feet', '/images/feet-mehendi.jpg', 'Beautiful feet design', '2026-12-19 10:43:08', 0.00),
(6, 'Traditional Design', 'Traditional', '/images/mehendi1.jpg', 'Traditional mehendi pattern', '2026-12-19 10:43:08', 0.00);

-- --------------------------------------------------------

-- 
-- Table structure for table `packages`
-- 

CREATE TABLE `packages` (
  `id` int(11) NOT NULL auto_increment,
  `name` varchar(120) NOT NULL,
  `description` text NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `duration` varchar(80) NOT NULL,
  `includes` text NOT NULL,
  `featured` tinyint(1) default '0',
  `created_at` timestamp NOT NULL default CURRENT_TIMESTAMP,
  PRIMARY KEY  (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1 AUTO_INCREMENT=10 ;

-- 
-- Dumping data for table `packages`
-- 

INSERT INTO `packages` (`id`, `name`, `description`, `price`, `duration`, `includes`, `featured`, `created_at`) VALUES 
(1, 'Bridal Mehendi', 'Full bridal mehendi with intricate traditional designs', 8000.00, '5-6 hours', 'Both hands and feet', 1, '2026-12-12 23:56:59'),
(2, 'Engagement Mehendi', 'Elegant mehendi for engagement celebrations', 3500.00, '2-3 hours', 'Hands', 1, '2026-12-12 23:56:59'),
(3, 'Guest Mehendi', 'Beautiful mehendi for wedding guests', 1500.00, '1-2 hours', 'Simple designs', 0, '2026-12-12 23:56:59'),
(4, 'Feet Mehendi', 'Detailed traditional feet mehendi designs', 2500.00, '1-2 hours', 'Both feet', 0, '2026-12-12 23:56:59'),
(5, 'Bridal Mehendi', 'Full bridal mehendi design', 15000.00, '5 hours', 'Hands and feet', 1, '2026-12-19 10:41:57'),
(6, 'Engagement Mehendi', 'Beautiful engagement design', 8000.00, '3 hours', 'Hands', 1, '2026-12-19 10:41:57'),
(7, 'Arabic Mehendi', 'Elegant Arabic patterns', 5000.00, '2 hours', 'Hands', 0, '2026-12-19 10:41:57'),
(8, 'Traditional Mehendi', 'Traditional mehendi patterns', 3000.00, '2 hours', 'Hands', 0, '2026-12-19 10:41:57'),
(9, 'Premium Bridal', 'Detailed premium bridal design', 20000.00, '6 hours', 'Hands and feet', 1, '2026-12-19 10:41:57');

-- 
-- Constraints for dumped tables
-- 

-- 
-- Constraints for table `bookings`
-- 
ALTER TABLE `bookings`
  ADD CONSTRAINT `fk_booking_package` FOREIGN KEY (`package_id`) REFERENCES `packages` (`id`) ON DELETE SET NULL;
