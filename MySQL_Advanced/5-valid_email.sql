-- Resets valid_email when a user's email address changes.
CREATE TRIGGER reset_valid_email
BEFORE UPDATE ON users
FOR EACH ROW
SET NEW.valid_email = IF(
    BINARY NEW.email <> BINARY OLD.email,
    0,
    NEW.valid_email
);
