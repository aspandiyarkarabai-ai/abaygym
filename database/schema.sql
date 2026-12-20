CREATE TABLE IF NOT EXISTS programs (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL CHECK (length(trim(name)) > 0),
    category VARCHAR(20) NOT NULL CHECK (category IN ('Strength', 'Cardio', 'Group', 'Personal')),
    image VARCHAR(200) NOT NULL,
    alt VARCHAR(150) NOT NULL,
    description VARCHAR(500) NOT NULL CHECK (length(trim(description)) > 0),
    details VARCHAR(120) NOT NULL CHECK (length(trim(details)) > 0)
);

CREATE TABLE IF NOT EXISTS contact_requests (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL CHECK (length(trim(name)) > 0),
    email VARCHAR(254) NOT NULL CHECK (position('@' IN email) > 1),
    preferred_date DATE NOT NULL,
    message VARCHAR(300) NOT NULL CHECK (length(trim(message)) > 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
