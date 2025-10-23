USE CYBERCAMPUS;

DROP TRIGGER IF EXISTS before_sensitive_data_insert;
DROP TRIGGER IF EXISTS before_sensitive_data_update;
DROP TRIGGER IF EXISTS trg_verify_change;

--separate sensitive data into its own table
CREATE TABLE SENSITIVE_DATA (
    student_id INT NOT NULL,
    id_type ENUM('ssn', 'tax_id') NOT NULL,
    id_cipher VARBINARY(256) NOT NULL, -- encrypted by application layer
    key_version SMALLINT NOT NULL DEFAULT 1,
    FORGEIGN KEY (student_id) REFERENCES STUDENTS(student_id)
        ON DELETE CASCADE
);

CREATE TABLE AUDIT_LOGS(
    event_id BIGINT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NULL,
    event_type ENUM('login', 'verify_status_change', 'blocked_sensitive_write') NOT NULL,
    actor VARCHAR(128) NULL,    --user/admin id that performed the changes
    ip VARCHAR(45) NOT NULL,
    details JSON NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX audit_student_time (student_id, created_at) 
);


-- Trigger to prevent insertion of sensitive data for non-company institution students
DELIMITER //

--Block inserts into sensitive data unless institution is company
CREATE TRIGGER before_sensitive_data_insert
BEFORE INSERT ON SENSITIVE_DATA
FOR EACH ROW
BEGIN
    DECLARE inst_type ENUM('highschool', 'university', 'company', 'government');

    SELECT institution_type INTO inst_type
    FROM INSTITUTIONS i
    JOIN STUDENT_INSTITUTIONS s on s.institution_id = i.institution_id
    WHERE s.student_id = NEW.student_id
    LIMIT 1;

    --If type is not company institution, prevent insert
    IF inst_type IS NULL OR inst_type <> 'company' THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'SENSITIVE_DATA allowed only for company users';
    END IF;
END//


--block updates unless institution is company
CREATE TRIGGER before_sensitive_data_update
BEFORE UPDATE ON SENSITIVE_DATA
FOR EACH ROW
BEGIN
    DECLARE inst_type ENUM('highschool', 'university', 'company', 'government');

    --check update
    SELECT institution_type INTO inst_type
    FROM INSTITUTIONS i
    JOIN STUDENT_INSTITUTIONS s on s.institution_id = i.institution_id
    WHERE s.student_id = NEW.student_id
    LIMIT 1;

    --If type is not company institution, prevent insert
    IF inst_type IS NULL OR inst_type <> 'company' THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'SENSITIVE_DATA allowed only for company users';
    END IF;


--verify status change logging
CREATE TRIGGER trg_verify_change
AFTER UPDATE ON STUDENT_INSTITUTIONS
FOR EACH ROW
BEGIN
    IF OLD.is_verified <> NEW.is_verified THEN
        INSERT INTO AUDIT_LOGS (student_id, event_type, details)
        VALUES (
            NEW.student_id,
            'verify_status_change',
            JSON_OBJECT('from', OLD.is_verified, 'to', NEW.is_verified)
        );
    END IF;
END//

DELIMITER ;

