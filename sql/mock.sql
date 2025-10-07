--- MOCK DATA ---

--- THERE IS NO DATA AS OF NOW ---

USE DATABASE CYBERCAMPUS;

INSERT INTO USERS(student_id, email, password_hash, school_name) VALUES
    ('', '', '', '', ''),
    ('', '', '', '', ''),
    ('', '', '', '', ''),
    ('', '', '', '', '');

SELECT COUNT(*) AS mtsu_count FROM USERS_MTSU;
SELECT COUNT(*) AS non_mtsu_count FROM USERS_NON_MTSU;
