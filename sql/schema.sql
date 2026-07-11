-- ==========================================================
-- Customer Lead CRM - MySQL Schema & Seed Data
-- ==========================================================

CREATE DATABASE IF NOT EXISTS customer_lead_crm
    CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE customer_lead_crm;

-- ----------------------------------------------------------
-- Table: users  (simple login, no Spring Security)
-- ----------------------------------------------------------
DROP TABLE IF EXISTS follow_up;
DROP TABLE IF EXISTS notes;
DROP TABLE IF EXISTS customer_lead;
DROP TABLE IF EXISTS lead_type;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL,
    full_name VARCHAR(100),
    role VARCHAR(20) DEFAULT 'EXECUTIVE'
) ENGINE=InnoDB;

-- ----------------------------------------------------------
-- Table: lead_type  (unlimited user-defined lead categories)
-- ----------------------------------------------------------
CREATE TABLE lead_type (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    type_name VARCHAR(100) NOT NULL UNIQUE,
    description VARCHAR(255),
    created_date DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ----------------------------------------------------------
-- Table: customer_lead
-- ----------------------------------------------------------
CREATE TABLE customer_lead (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    mobile VARCHAR(20) NOT NULL,
    alternate_number VARCHAR(20),
    email VARCHAR(100),
    lead_type_id BIGINT NOT NULL,
    city VARCHAR(100),
    address VARCHAR(255),
    requirement TEXT,
    lead_source VARCHAR(100),
    assigned_executive VARCHAR(100),
    discussion_details TEXT,
    visit_date DATE,
    next_followup_date DATE,
    status VARCHAR(30) DEFAULT 'New',
    priority VARCHAR(20) DEFAULT 'Warm',
    created_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_customer_lead_type FOREIGN KEY (lead_type_id) REFERENCES lead_type(id) ON DELETE RESTRICT,
    INDEX idx_status (status),
    INDEX idx_priority (priority),
    INDEX idx_city (city),
    INDEX idx_next_followup (next_followup_date),
    INDEX idx_mobile (mobile),
    INDEX idx_customer_name (customer_name)
) ENGINE=InnoDB;

-- ----------------------------------------------------------
-- Table: follow_up  (follow-up history per lead)
-- ----------------------------------------------------------
CREATE TABLE follow_up (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_lead_id BIGINT NOT NULL,
    followup_date DATE NOT NULL,
    remarks TEXT,
    status VARCHAR(30),
    next_followup_date DATE,
    created_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_followup_lead FOREIGN KEY (customer_lead_id) REFERENCES customer_lead(id) ON DELETE CASCADE,
    INDEX idx_followup_lead (customer_lead_id),
    INDEX idx_followup_next_date (next_followup_date)
) ENGINE=InnoDB;

-- ----------------------------------------------------------
-- Table: notes  (unlimited notes per lead)
-- ----------------------------------------------------------
CREATE TABLE notes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_lead_id BIGINT NOT NULL,
    content TEXT NOT NULL,
    created_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_notes_lead FOREIGN KEY (customer_lead_id) REFERENCES customer_lead(id) ON DELETE CASCADE,
    INDEX idx_notes_lead (customer_lead_id)
) ENGINE=InnoDB;

-- ==========================================================
-- Seed Data
-- ==========================================================

INSERT INTO users (username, password, full_name, role) VALUES
('admin', 'admin123', 'Administrator', 'ADMIN'),
('executive1', 'exec123', 'Ravi Kumar', 'EXECUTIVE');

INSERT INTO lead_type (type_name, description) VALUES
('School Admission', 'Leads related to school admissions'),
('Apartments', 'Leads related to apartment sales/rentals'),
('Property', 'General property / real estate leads'),
('Laptops', 'Laptop and computer sales leads'),
('Insurance', 'Insurance policy leads'),
('Cars', 'Car sales leads'),
('Hospitals', 'Hospital / healthcare enquiry leads');

INSERT INTO customer_lead
(customer_name, mobile, alternate_number, email, lead_type_id, city, address, requirement, lead_source, assigned_executive, discussion_details, visit_date, next_followup_date, status, priority)
VALUES
('Amit Sharma', '9876543210', '9876500000', 'amit.sharma@example.com', 1, 'Bhubaneswar', 'Patia, Bhubaneswar', 'Admission for Class 5', 'Website', 'Ravi Kumar', 'Interested, wants fee structure', '2026-07-05', CURDATE(), 'Follow Up', 'Hot'),
('Sunita Rao', '9876543211', NULL, 'sunita.rao@example.com', 2, 'Hyderabad', 'Gachibowli', '2BHK apartment under 60L', 'Referral', 'Ravi Kumar', 'Site visit scheduled', '2026-07-08', CURDATE(), 'Visit Scheduled', 'Hot'),
('Rakesh Gupta', '9876543212', '9876500002', 'rakesh.gupta@example.com', 4, 'Delhi', 'Karol Bagh', 'Gaming laptop under 90k', 'Walk-in', 'Priya Singh', 'Sent quotation', '2026-06-20', CURDATE() + INTERVAL 2 DAY, 'Negotiation', 'Warm'),
('Meena Iyer', '9876543213', NULL, 'meena.iyer@example.com', 5, 'Chennai', 'T Nagar', 'Health insurance for family of 4', 'Phone Enquiry', 'Priya Singh', 'Explained plans, awaiting decision', NULL, CURDATE() - INTERVAL 1 DAY, 'Interested', 'Warm'),
('Vikram Nair', '9876543214', '9876500004', 'vikram.nair@example.com', 6, 'Bengaluru', 'Whitefield', 'SUV under 15L', 'Website', 'Ravi Kumar', 'Test drive done', '2026-07-01', CURDATE() - INTERVAL 3 DAY, 'Negotiation', 'Hot'),
('Anjali Das', '9876543215', NULL, 'anjali.das@example.com', 7, 'Bhubaneswar', 'Chandrasekharpur', 'Cardiology consultation enquiry', 'Referral', 'Priya Singh', 'Appointment booked', NULL, NULL, 'Closed Won', 'Not a Customer'),
('Suresh Patil', '9876543216', '9876500006', 'suresh.patil@example.com', 3, 'Pune', 'Kothrud', '3BHK flat resale', 'Website', 'Ravi Kumar', 'Not responding to calls', '2026-06-15', CURDATE() - INTERVAL 5 DAY, 'Not Interested', 'Cold');

INSERT INTO follow_up (customer_lead_id, followup_date, remarks, status, next_followup_date) VALUES
(1, '2026-07-05', 'Initial discussion done, sent brochure', 'Follow Up', CURDATE()),
(2, '2026-07-08', 'Confirmed site visit for Sunday', 'Visit Scheduled', CURDATE()),
(3, '2026-06-20', 'Shared laptop configurations and pricing', 'Negotiation', CURDATE() + INTERVAL 2 DAY),
(4, '2026-07-01', 'Explained premium plans', 'Interested', CURDATE() - INTERVAL 1 DAY);

INSERT INTO notes (customer_lead_id, content) VALUES
(1, 'Parent is comparing with 2 other schools nearby.'),
(2, 'Budget is flexible if the location is right.'),
(3, 'Prefers RTX graphics card, willing to pay extra.');
