# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Endpoints

### Products

#### Get All Products
```
GET /products
```

**Response:**
```json
[
  {
    "id": "uuid-string",
    "name": "Fresh Apples",
    "price": 4.99,
    "category": "Fruits",
    "image": "🍎",
    "stock": 50
  }
]
```

#### Get Product by ID
```
GET /products/:id
```

**Parameters:**
- `id` (string) - Product ID

**Response:**
```json
{
  "id": "uuid-string",
  "name": "Fresh Apples",
  "price": 4.99,
  "category": "Fruits",
  "image": "🍎",
  "stock": 50
}
```

#### Search Products
```
GET /products/search/:query
```

**Parameters:**
- `query` (string) - Search term (product name or category)

**Response:**
```json
[
  {
    "id": "uuid-string",
    "name": "Fresh Apples",
    "price": 4.99,
    "category": "Fruits",
    "image": "🍎",
    "stock": 50
  }
]
```

### Orders

#### Create Order
```
POST /orders
```

**Request Body:**
```json
{
  "items": [
    {
      "productId": "uuid-string",
      "quantity": 2
    }
  ],
  "customerInfo": {
    "name": "John Doe",
    "email": "john@example.com",
    "address": "123 Main St, City, State 12345",
    "phone": "555-1234567"
  }
}
```

**Response:**
```json
{
  "id": "order-uuid",
  "items": [
    {
      "productId": "uuid-string",
      "quantity": 2
    }
  ],
  "customerInfo": {
    "name": "John Doe",
    "email": "john@example.com",
    "address": "123 Main St, City, State 12345",
    "phone": "555-1234567"
  },
  "total": 9.98,
  "status": "pending",
  "createdAt": "2025-12-11T12:00:00.000Z"
}
```

#### Get All Orders
```
GET /orders
```

**Response:**
```json
[
  {
    "id": "order-uuid",
    "items": [...],
    "customerInfo": {...},
    "total": 9.98,
    "status": "pending",
    "createdAt": "2025-12-11T12:00:00.000Z"
  }
]
```

#### Get Order by ID
```
GET /orders/:id
```

**Parameters:**
- `id` (string) - Order ID

**Response:**
```json
{
  "id": "order-uuid",
  "items": [...],
  "customerInfo": {...},
  "total": 9.98,
  "status": "pending",
  "createdAt": "2025-12-11T12:00:00.000Z"
}
```

#### Update Order Status
```
PUT /orders/:id
```

**Parameters:**
- `id` (string) - Order ID

**Request Body:**
```json
{
  "status": "shipped"
}
```

**Response:**
```json
{
  "id": "order-uuid",
  "items": [...],
  "customerInfo": {...},
  "total": 9.98,
  "status": "shipped",
  "createdAt": "2025-12-11T12:00:00.000Z"
}
```

### Health Check

#### Server Status
```
GET /health
```

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2025-12-11T12:00:00.000Z"
}
```

## Error Responses

### 400 Bad Request
```json
{
  "error": "Order must contain items"
}
```

### 404 Not Found
```json
{
  "error": "Product not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error"
}
```

## Order Status Values
- `pending` - Order received, awaiting processing
- `confirmed` - Order confirmed
- `processing` - Order being prepared
- `shipped` - Order shipped
- `delivered` - Order delivered
- `cancelled` - Order cancelled

## Sample cURL Requests

### Get All Products
```bash
curl http://localhost:5000/api/products
```

### Search for "apple"
```bash
curl http://localhost:5000/api/products/search/apple
```

### Create an Order
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "items": [{"productId": "product-id-here", "quantity": 2}],
    "customerInfo": {
      "name": "John Doe",
      "email": "john@example.com",
      "address": "123 Main St",
      "phone": "555-1234"
    }
  }'
```

### Update Order Status
```bash
curl -X PUT http://localhost:5000/api/orders/order-id-here \
  -H "Content-Type: application/json" \
  -d '{"status": "shipped"}'
```
