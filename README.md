# Mohammad-Yousaf-Masoodi-Week-3

Catalog API v1 (Express)

A simple RESTful API for managing products and categories, built using Node.js and Express.

This project is part of Week 3 – Milestone #3 (Backend Internship Practice) and focuses on learning Express, REST APIs, middleware, routing, and testing.

---

FEATURES

- Express-based REST API
- Products and Categories management
- JSON request and response format
- Input validation
- Proper HTTP status codes
- Search functionality
- Pagination support
- Automated tests

---

TECH STACK

- Node.js
- Express.js
- pnpm (package manager)
- Node test runner
- curl (for manual testing)

---

GETTING STARTED

Install dependencies

pnpm install

Start the server

pnpm start

Server runs at

http://localhost:3000

Health check

curl http://localhost:3000/health

Expected response

{ "status": "ok" }

---

API ENDPOINTS

HEALTH

GET /health

---

PRODUCTS

Get all products

GET /products

Example
curl http://localhost:3000/products

Get product by id

GET /products/:id

Example
curl http://localhost:3000/products/1

Create product

POST /products

Example
curl -X POST http://localhost:3000/products -H "Content-Type: application/json" -d '{"name":"Laptop","price":1200,"categoryId":"1"}'

Update product

PUT /products/:id

Example
curl -X PUT http://localhost:3000/products/1 -H "Content-Type: application/json" -d '{"name":"Gaming Laptop","price":1500,"categoryId":"1"}'

Delete product

DELETE /products/:id

Example
curl -X DELETE http://localhost:3000/products/1

---

CATEGORIES

Get all categories

GET /categories

Example
curl http://localhost:3000/categories

Get category by id

GET /categories/:id

Example
curl http://localhost:3000/categories/1

Create category

POST /categories

Example
curl -X POST http://localhost:3000/categories -H "Content-Type: application/json" -d '{"name":"Electronics"}'

Update category

PUT /categories/:id

Example
curl -X PUT http://localhost:3000/categories/1 -H "Content-Type: application/json" -d '{"name":"Tech"}'

Delete category

DELETE /categories/:id

Example
curl -X DELETE http://localhost:3000/categories/1

---

QUERY FEATURES

Search

GET /products?search=laptop

Example
curl "http://localhost:3000/products?search=laptop"

Pagination

GET /products?limit=10&offset=0

Example
curl "http://localhost:3000/products?limit=5&offset=0"

---

VALIDATION RULES

Product

Required fields:

- name (string)
- price (number >= 0)
- categoryId (string)

Category

Required fields:

- name (string)

---

RUNNING TESTS

pnpm test

The project should have at least 8 passing tests.

---
Demo Video Link
https://drive.google.com/file/d/1kl1pgVGD_bPkLuJNyqAjTNU0SNsMTt1H/view?usp=sharing