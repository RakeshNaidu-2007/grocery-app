# GroceryCart - Online Grocery Selling App

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

A modern, full-stack online grocery selling application with React frontend and Node.js/Express backend.

## 🌟 Features

- **Product Catalog**: Browse fresh groceries across multiple categories
- **Shopping Cart**: Add/remove items, adjust quantities
- **Checkout System**: Customer information collection and order placement
- **Order Management**: Track and manage customer orders
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Updates**: Instant cart and product updates
- **Search & Filter**: Find products quickly by name or category

## 🏗️ Project Structure

```
grocery-app/
├── frontend/                 # React.js web application
│   ├── public/
│   │   └── index.html       # HTML entry point
│   ├── src/
│   │   ├── App.js           # Main app component
│   │   ├── App.css          # Styling
│   │   ├── index.js         # React entry point
│   │   └── index.css        # Global styles
│   ├── package.json         # Frontend dependencies
│   └── .gitignore
│
├── backend/                  # Node.js/Express API server
│   ├── server.js            # Main server file
│   ├── package.json         # Backend dependencies
│   ├── .env                 # Environment variables
│   └── .gitignore
│
├── docs/                     # Documentation
│   ├── API.md              # API documentation
│   ├── SETUP.md            # Setup guide
│   └── DEPLOYMENT.md       # Deployment guide
│
├── README.md                # This file
└── .gitignore

```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- npm or yarn
- Git

### Backend Setup

```bash
cd backend
npm install
npm start
```

Backend will run on `http://localhost:5000`

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend will run on `http://localhost:3000`

## 📚 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/search/:query` - Search products

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id` - Update order status

### Health
- `GET /api/health` - Server health check

## 📦 Sample Product Data

The app comes with 8 pre-loaded products:
- Fresh Apples ($4.99)
- Organic Carrots ($2.99)
- Milk 1L ($3.49)
- Whole Wheat Bread ($3.99)
- Orange Juice 1L ($4.49)
- Bananas ($0.79 per lb)
- Eggs 12 count ($5.99)
- Tomatoes ($3.49)

## 🎨 User Interface

### Home Page
- Product grid with search functionality
- Category filtering
- Stock availability display
- Shopping cart preview

### Shopping Cart
- Item quantity adjustment
- Price calculation
- Remove items
- Subtotal display

### Checkout
- Customer information form
- Address input
- Order summary
- Payment ready (mock)

## 🔧 Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
```

### Frontend (package.json proxy)
```json
"proxy": "http://localhost:5000"
```

## 🧪 Testing

### Test the Backend API

```bash
# Health check
curl http://localhost:5000/api/health

# Get all products
curl http://localhost:5000/api/products

# Search products
curl http://localhost:5000/api/products/search/apple

# Create order
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "items": [{"productId": "123", "quantity": 2}],
    "customerInfo": {
      "name": "John Doe",
      "email": "john@example.com",
      "address": "123 Main St",
      "phone": "555-1234"
    }
  }'
```

## 🛠️ Technology Stack

### Frontend
- **React** 18.2 - UI framework
- **CSS3** - Styling with grid and flexbox
- **Fetch API** - HTTP requests

### Backend
- **Node.js** - Runtime environment
- **Express** 4.18 - Web framework
- **CORS** - Cross-origin requests
- **UUID** - Unique ID generation
- **Dotenv** - Environment configuration

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Deployment

### Deploy Backend (Heroku)
```bash
cd backend
heroku create grocery-app-api
heroku config:set PORT=5000
git push heroku main
```

### Deploy Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy build folder to Vercel or Netlify
```

See `docs/DEPLOYMENT.md` for detailed instructions.

## 📝 Code Examples

### Add Product to Cart (Frontend)
```javascript
const addToCart = (product) => {
  const existingItem = cart.find(item => item.id === product.id);
  if (existingItem) {
    setCart(cart.map(item =>
      item.id === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ));
  } else {
    setCart([...cart, { ...product, quantity: 1 }]);
  }
};
```

### Fetch Products (Frontend)
```javascript
useEffect(() => {
  fetch('/api/products')
    .then(res => res.json())
    .then(data => setProducts(data))
    .catch(err => console.error('Error:', err));
}, []);
```

### Create Order (Backend)
```javascript
app.post('/api/orders', (req, res) => {
  const { items, customerInfo } = req.body;
  const order = {
    id: uuidv4(),
    items,
    customerInfo,
    total: calculateTotal(items),
    status: 'pending',
    createdAt: new Date()
  };
  orders.push(order);
  res.status(201).json(order);
});
```

## 🐛 Troubleshooting

### CORS Errors
- Ensure backend is running on port 5000
- Check proxy setting in frontend `package.json`

### Products Not Loading
- Verify backend API is accessible: `http://localhost:5000/api/products`
- Check browser console for errors

### Order Creation Fails
- Ensure all required fields are filled in checkout form
- Verify backend is accepting POST requests

## 📄 License

MIT License - See LICENSE file for details

## 👥 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📞 Support

For issues, questions, or suggestions, please open an issue on GitHub or contact support@groceryapp.com

## 🔮 Future Enhancements

- [ ] User authentication and accounts
- [ ] Payment gateway integration (Stripe)
- [ ] Real-time order tracking with maps
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Admin dashboard
- [ ] Inventory management
- [ ] Analytics and reporting
- [ ] Mobile app (React Native)
- [ ] Email notifications

---

**Happy Grocery Shopping! 🛒**

Made with ❤️ by the GroceryCart Team
