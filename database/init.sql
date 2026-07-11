CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    age INT NOT NULL
);

INSERT INTO users (name, email, age)
VALUES
('Mukul', 'mukul@test.com', 24),
('Rahul', 'rahul@test.com', 28),
('Amit', 'amit@test.com', 30)
ON CONFLICT (email) DO NOTHING;