-- Indexes the first character of each name together with its score.
CREATE INDEX idx_name_first_score ON names (name(1), score);
