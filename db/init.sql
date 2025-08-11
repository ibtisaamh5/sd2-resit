CREATE DATABASE IF NOT EXISTS sd2_example;
USE sd2_example;
CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100)
);
INSERT INTO students (name, email)
VALUES ('Aisha','aisha@example.com'), ('Rahim','rahim@example.com'), ('Ibtisaam Hussein','ibtisaam@example.com');
