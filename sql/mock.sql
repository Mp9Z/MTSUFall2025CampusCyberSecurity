-- ===========================================
--  MOCK DATA FOR CYBERCAMPUS DATABASE
-- ===========================================

USE CYBERCAMPUS;

-- ===========================================
--  SAMPLE INSTITUTIONS
-- ===========================================

INSERT INTO INSTITUTIONS (institution_name, primary_domain, student_table, institution_type)
VALUES
('Nashville', 'gmail.com', 'STUDENT_INSTITUTIONS', 'university'),
('Blue Ridge University', 'blueridge.edu', 'STUDENT_INSTITUTIONS', 'university'),
('Tech Valley High', 'techvalley.org', 'STUDENT_INSTITUTIONS', 'highschool'),
('SecureData Corp', 'securedata.com', 'STUDENT_INSTITUTIONS', 'company');

-- ===========================================
--  SAMPLE STUDENTS (password = "Password123!")
-- ===========================================

INSERT INTO STUDENT_INSTITUTIONS (student_id, name, email, password_hash, is_verified)
VALUES
('BRU001', 'Alex Carter', 'alex.carter@blueridge.edu', '$2b$12$Y7ED.3R9YoT7uUhiVQeZse18QG9V1UQ0bIukfxDC3TjK2vHtJzsyK', TRUE),
('BRU002', 'Jordan Smith', 'jordan.smith@blueridge.edu', '$2b$12$Y7ED.3R9YoT7uUhiVQeZse18QG9V1UQ0bIukfxDC3TjK2vHtJzsyK', TRUE),
('TVH001', 'Riley Johnson', 'riley.johnson@techvalley.org', '$2b$12$Y7ED.3R9YoT7uUhiVQeZse18QG9V1UQ0bIukfxDC3TjK2vHtJzsyK', FALSE),
('SDC001', 'Taylor Morgan', 'taylor.morgan@securedata.com', '$2b$12$Y7ED.3R9YoT7uUhiVQeZse18QG9V1UQ0bIukfxDC3TjK2vHtJzsyK', TRUE);

-- ===========================================
--  CHECK DATA
-- ===========================================

SELECT COUNT(*) AS total_students FROM STUDENT_INSTITUTIONS;
SELECT COUNT(*) AS total_institutions FROM INSTITUTIONS;
SELECT * FROM STUDENT_INSTITUTIONS;
SELECT * FROM INSTITUTIONS;
