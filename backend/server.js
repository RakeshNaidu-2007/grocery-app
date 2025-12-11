require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory database
let products = [
  { id: uuidv4(), name: 'Fresh Apples', price: 4.99, category: 'Fruits', image: '🍎', stock: 50 },
  { id: uuidv4(), name: 'Organic Carrots', price: 2.99, category: 'Vegetables', image: '🥕', stock: 75 },
  { id: uuidv4(), name: 'Milk (1L)', price: 3.49, category: 'Dairy', image: '🥛', stock: 100 },
  { id: uuidv4(), name: 'Whole Wheat Bread', price: 3.99, category: 'Bakery', image: '🍞', stock: 40 },
  { id: uuidv4(), name: 'Orange Juice (1L)', price: 4.49, category: 'Beverages', image: '🧃', stock: 60 },
  { id: uuidv4(), name: 'Bananas (per lb)', price: 0.79, category: 'Fruits', image: '🍌', stock: 120 },
  { id: uuidv4(), name: 'Eggs (12 count)', price: 5.99, category: 'Dairy', image: '🥚', stock: 80 },
  { id: uuidv4(), name: 'Tomatoes', price: 3.49, category: 'Vegetables', image: '🍅', stock: 90 },
];

let orders = [];

// Routes

// Get all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Get product by ID
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

// Search products
app.get('/api/products/search/:query', (req, res) => {
  const query = req.params.query.toLowerCase();
  const results = products.filter(p => 
    p.name.toLowerCase().includes(query) || 
    p.category.toLowerCase().includes(query)
  );
  res.json(results);
});

// Create order
app.post('/api/orders', (req, res) => {
  const { items, customerInfo } = req.body;
  
  if (!items || items.length === 0) {
    return res.status(400).json({ error: 'Order must contain items' });
  }

  // Calculate total
  let total = 0;
  for (let item of items) {
    const product = products.find(p => p.id === item.productId);
    if (!product) {
      return res.status(404).json({ error: `Product ${item.productId} not found` });
    }
    total += product.price * item.quantity;
  }

  const order = {
    id: uuidv4(),
    items,
    customerInfo,
    total,
    status: 'pending',
    createdAt: new Date()
  };

  orders.push(order);
  res.status(201).json(order);
});

// Get all orders
app.get('/api/orders', (req, res) => {
  res.json(orders);
});

// Get order by ID
app.get('/api/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  res.json(order);
});

// Update order status
app.put('/api/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  
  if (req.body.status) {
    order.status = req.body.status;
  }
  
  res.json(order);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`🛒 Grocery App Backend running on http://localhost:${PORT}`);
  console.log(`📚 API Documentation: http://localhost:${PORT}/api`);
});
