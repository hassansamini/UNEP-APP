CREATE DATABASE staff_app;
USE staff_app;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50),
  password VARCHAR(255)
);

INSERT INTO users VALUES (1,'admin',MD5('admin123'));

CREATE TABLE staff (
  id INT AUTO_INCREMENT PRIMARY KEY,
  indexnumber VARCHAR(50),
  fullnames VARCHAR(150),
  email VARCHAR(100),
  currentlocation VARCHAR(100),
  education VARCHAR(100),
  dutystation VARCHAR(100),
  remote_available BOOLEAN,
  software VARCHAR(100),
  software_level VARCHAR(50),
  language VARCHAR(50),
  responsibility_level VARCHAR(50)
);
