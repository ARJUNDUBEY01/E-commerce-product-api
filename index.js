const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory product data
let products = [
  {
    id: 1,
    name: "Wireless Mouse",
    category: "Electronics",
    price: 799,
    stock: 25,
    rating: 4.3
  },
  {
    id: 2,
    name: "Running Shoes",
    category: "Footwear",
    price: 2499,
    stock: 40,
    rating: 4.5
  },
  {
    id: 3,
    name: "Laptop Stand",
    category: "Accessories",
    price: 999,
    stock: 30,
    rating: 4.2
  },
  {
    id: 4,
    name: "Smart Watch",
    category: "Electronics",
    price: 4999,
    stock: 12,
    rating: 4.4
  },
  {
    id: 5,
    name: "Backpack",
    category: "Fashion",
    price: 1599,
    stock: 50,
    rating: 4.1
  }
];

// --- GET Routes ---

// 1. GET /products - Return all products
app.get('/products', (req, res) => {
  res.status(200).json(products);
});

// 2. GET /products/:id - Return product by ID
app.get('/products/:id', (req, res) => {
  const productId = parseInt(req.params.id);
  const product = products.find(p => p.id === productId);

  if (product) {
    res.status(200).json(product);
  } else {
    res.status(404).json({ message: "Product not found" });
  }
});

// 3. GET /products/category/:categoryName - Return products by category
app.get('/products/category/:categoryName', (req, res) => {
  const category = req.params.categoryName;
  const filteredProducts = products.filter(p => 
    p.category.toLowerCase() === category.toLowerCase()
  );
  res.status(200).json(filteredProducts);
});

// --- POST Route ---

// 4. POST /products - Add a new product
app.post('/products', (req, res) => {
  const { name, category, price, stock, rating } = req.body;
  
  const newProduct = {
    id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
    name,
    category,
    price,
    stock,
    rating: rating || 0
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

// --- PUT Routes ---

// 5. PUT /products/:id - Replace entire product
app.put('/products/:id', (req, res) => {
  const productId = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === productId);

  if (index !== -1) {
    const { name, category, price, stock, rating } = req.body;
    products[index] = {
      id: productId,
      name,
      category,
      price,
      stock,
      rating
    };
    res.status(200).json(products[index]);
  } else {
    res.status(404).json({ message: "Product not found" });
  }
});

// 6. PUT /products/:id/stock - Update only stock value
app.put('/products/:id/stock', (req, res) => {
  const productId = parseInt(req.params.id);
  const product = products.find(p => p.id === productId);

  if (product) {
    const { stock } = req.body;
    product.stock = stock;
    res.status(200).json(product);
  } else {
    res.status(404).json({ message: "Product not found" });
  }
});

// 7. PUT /products/:id/price - Update only price
app.put('/products/:id/price', (req, res) => {
  const productId = parseInt(req.params.id);
  const product = products.find(p => p.id === productId);

  if (product) {
    const { price } = req.body;
    product.price = price;
    res.status(200).json(product);
  } else {
    res.status(404).json({ message: "Product not found" });
  }
});

// Health check route
app.get('/', (req, res) => {
  res.send('E-Commerce Product API is running!');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
