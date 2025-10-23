USE CYBERCAMPUS;

ALTER TABLE INSTITUTIONS 
    MODIFY institution_type ENUM('highschool', 'university', 'company', 'government') NOT NULL;

ALTER TABLE INSTITUTIONS
    ADD COLUMN institution_subtype ENUM('university', 'community_college', 'technical_school') NOT NULL AFTER institution_type;


ALTER TABLE INSTITUTIONS
    ADD CONSTRAINT university_subtype_check
    CHECK (
        institution_subtype IS NULL or institution_type = 'university'
    );


ALTER TABLE STUDENT_INSTITUTIONS
    ADD COLUMN institution_id INT NULL,
    ADD FOREIGN KEY (institution_id) REFERENCES INSTITUTIONS(institution_id)
        ON DELETE SET NULL;


ALTER TABLE STUDENT_INSTITUTIONS
    DROP COLUMN ssn_or_taxid,
    DROP COLUMN id_type;


--here we can check which institution each student belongs to based on their email domain
UPDATE STUDENT_INSTITUTIONS s
    JOIN INSTITUTIONS i ON i.primary_domain = s.email_domain
    SET s.institution_id = i.institution_id
    WHERE s.institution_id IS NULL;

CREATE INDEX last_login_index ON STUDENT_INSTITUTIONS(last_login);