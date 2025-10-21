USE CYBERCAMPUS;

DROP TABLE IF EXISTS INSTITUTIONS;
DROP TABLE IF EXISTS STUDENT_INSTITUTIONS;


-- Table to store institution lists (universities and companies)
CREATE TABLE INSTITUTIONS (
    institution_id INT PRIMARY KEY AUTO_INCREMENT,
    institution_name VARCHAR(255) NOT NULL UNIQUE,
    primary_domain VARCHAR(255) NOT NULL UNIQUE,
    student_table VARCHAR(255) NOT NULL UNIQUE,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    institution_type ENUM('highschool', 'university', 'company') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for institution skeleton
CREATE TABLE STUDENT_INSTITUTIONS(
    student_id VARCHAR(64) PRIMARY KEY NOT NULL,
    email VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,

    -- course progress tracking
    state_json JSON NULL,
    course_completed BOOLEAN NOT NULL DEFAULT FALSE,
    last_login TIMESTAMP NULL DEFAULT NULL,

    -- optional, id verification used by companies only
    ssn_or_taxid VARCHAR(20) NULL,                  -- can use SSN or TaxID
    id_type ENUM('SSN', 'TaxID') NULL,


    is_verified BOOLEAN NOT NULL DEFAULT FALSE,
    date_joined TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    email_domain VARCHAR(255)
        GENERATED ALWAYS AS (LOWER(SUBSTRING_INDEX(email, '@', -1))) STORED,
    
    CHECK (email LIKE '%@%')
);


CREATE TABLE COMPANY(
    institution_id INT PRIMARY KEY,
    company_registration VARCHAR(30) NOT NULL,
    contact_email VARCHAR(255) NOT NULL,
    date_joined TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (institution_id) REFERENCES INSTITUTIONS(institution_id)
        ON DELETE CASCADE
);