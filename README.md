# E-Commerce Product API

A REST API built with Express.js that manages product data for an e-commerce platform using an in-memory JSON array.

## Features
- Implement 3 GET routes
- Implement 1 POST route
- Implement 3 PUT routes
- Follows REST principles
- Correct HTTP status codes
- In-memory storage (JSON array)

## Tech Stack
- Node.js
- Express.js
- CORS

## Prerequisites
- Node.js installed on your machine

## Installation & Running Locally

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```bash
   cd node26feb
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the server:
   ```bash
   node index.js
   ```
   The API will be available at `http://localhost:3000`.

## API Documentation

### Base URL
`http://localhost:3000` (or your deployed Render URL)

### Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products` | Return all products |
| GET | `/products/:id` | Return product by ID |
| GET | `/products/category/:categoryName` | Return products by category |
| POST | `/products` | Add a new product (ID is auto-generated) |
| PUT | `/products/:id` | Replace entire product |
| PUT | `/products/:id/stock` | Update only stock value |
| PUT | `/products/:id/price` | Update only price |

### Sample Product Structure
```json
{
  "id": 1,
  "name": "Wireless Mouse",
  "category": "Electronics",
  "price": 799,
  "stock": 25,
  "rating": 4.3
}
```

## Deployment
This API is ready for deployment on platforms like Render or Heroku. It uses `process.env.PORT` to listen on the correct port assigned by the hosting provider.
