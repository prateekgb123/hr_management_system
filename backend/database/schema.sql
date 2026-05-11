CREATE DATABASE hrms;

USE hrms;

CREATE TABLE users (

    id INT PRIMARY KEY AUTO_INCREMENT,

    name VARCHAR(100),

    email VARCHAR(100) UNIQUE,

    password VARCHAR(255)

);

CREATE TABLE employees (

    id INT PRIMARY KEY AUTO_INCREMENT,

    name VARCHAR(100),

    email VARCHAR(100),

    department VARCHAR(100),

    role VARCHAR(100),

    salary INT,

    attendance VARCHAR(20)

);