-- Adds a correction, creating the project first if needed.
DELIMITER $$
CREATE PROCEDURE AddBonus(
    IN user_id INT,
    IN project_name VARCHAR(255),
    IN score INT
)
BEGIN
    DECLARE existing_project_id INT DEFAULT NULL;

    SET existing_project_id = (
        SELECT id
        FROM projects
        WHERE name = project_name
        ORDER BY id
        LIMIT 1
    );

    IF existing_project_id IS NULL THEN
        INSERT INTO projects (name) VALUES (project_name);
        SET existing_project_id = LAST_INSERT_ID();
    END IF;

    INSERT INTO corrections (user_id, project_id, score)
    VALUES (user_id, existing_project_id, score);
END$$
DELIMITER ;
