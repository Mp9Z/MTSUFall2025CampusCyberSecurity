USE DATABASE CYBERCAMPUS;

DROP TABLE IF EXISTS INSTITUTIONS;
DROP TABLE IF EXISTS INSTITUTION_DOMAINS;


-- Table to store institutions (universities and companies)
CREATE TABLE INSTITUTIONS (
    institution_id INT PRIMARY KEY AUTO_INCREMENT,
    institution_name VARCHAR(255) NOT NULL,
    institution_type ENUM('university', 'company') NOT NULL
);

-- Domains -> handles multiple email domains
CREATE TABLE INSTITUTION_DOMAINS(
    domain_id INT PRIMARY KEY AUTO_INCREMENT,
    institution_id INT NOT NULL,
    domain VARCHAR(255) NOT NULL UNIQUE,
    FOREIGN KEY (institution_id) REFERENCES INSTITUTIONS(institution_id)
);


CREATE TABLE INSTITUTION_IDS(
    institution_id INT NOT NULL,
    student_id VARCHAR(50) NOT NULL,
    PRIMARY KEY (institution_id, student_id),
    FOREIGN KEY (institution_id) REFERENCES INSTITUTIONS(institution_id)
);