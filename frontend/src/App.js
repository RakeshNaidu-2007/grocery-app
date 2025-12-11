import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [loading, setLoading] = useState(true);
  const [orderPlaced, setOrderPlaced] = useState(null);

  useEffect(() => {
    // Fetch products from backend
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => console.error('Error fetching products:', err));
  }, []);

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

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(cart.map(item =>
        item.id === productId
          ? { ...item, quantity }
          : item
      ));
    }
  };

  const getTotal = () => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    const orderData = {
      items: cart.map(item => ({ productId: item.id, quantity: item.quantity })),
      customerInfo: {
        name: formData.get('name'),
        email: formData.get('email'),
        address: formData.get('address'),
        phone: formData.get('phone')
      }
    };

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });
      const order = await response.json();
      setOrderPlaced(order);
      setCart([]);
      setShowCheckout(false);
    } catch (err) {
      console.error('Error placing order:', err);
    }
  };

  if (loading) {
    return <div className="loading">Loading products...</div>;
  }

  return (
    <div className="App">
      <header className="header">
        <h1>🛒 GroceryCart - Online Grocery Store</h1>
        <p>Fresh groceries delivered to your doorstep</p>
      </header>

      {orderPlaced && (
        <div className="order-success">
          <h2>✅ Order Placed Successfully!</h2>
          <p>Order ID: <strong>{orderPlaced.id}</strong></p>
          <p>Total: <strong>${orderPlaced.total.toFixed(2)}</strong></p>
          <button onClick={() => setOrderPlaced(null)}>Continue Shopping</button>
        </div>
      )}

      <div className="container">
        <section className="products-section">
          <h2>Available Products</h2>
          <div className="products-grid">
            {products.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">{product.image}</div>
                <h3>{product.name}</h3>
                <p className="category">{product.category}</p>
                <p className="price">${product.price.toFixed(2)}</p>
                <p className="stock">Stock: {product.stock}</p>
                <button 
                  className="add-btn" 
                  onClick={() => addToCart(product)}
                  disabled={product.stock === 0}
                >
                  {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>
              </div>
            ))}
          </div>
        </section>

        <aside className="cart-section">
          <h2>Shopping Cart ({cart.length})</h2>
          {cart.length === 0 ? (
            <p className="empty-cart">Your cart is empty</p>
          ) : (
            <>
              <div className="cart-items">
                {cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <span className="item-image">{item.image}</span>
                    <div className="item-details">
                      <p className="item-name">{item.name}</p>
                      <p className="item-price">${item.price.toFixed(2)}</p>
                    </div>
                    <div className="quantity-control">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                      <input 
                        type="number" 
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                      />
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                    <p className="item-total">${(item.price * item.quantity).toFixed(2)}</p>
                    <button 
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
              <div className="cart-summary">
                <p className="total">Total: <strong>${getTotal()}</strong></p>
                <button 
                  className="checkout-btn"
                  onClick={() => setShowCheckout(!showCheckout)}
                >
                  {showCheckout ? 'Cancel' : 'Proceed to Checkout'}
                </button>
              </div>
            </>
          )}

          {showCheckout && cart.length > 0 && (
            <form className="checkout-form" onSubmit={handleCheckout}>
              <h3>Checkout Details</h3>
              <input 
                type="text" 
                name="name" 
                placeholder="Full Name" 
                required 
              />
              <input 
                type="email" 
                name="email" 
                placeholder="Email" 
                required 
              />
              <input 
                type="tel" 
                name="phone" 
                placeholder="Phone Number" 
                required 
              />
              <textarea 
                name="address" 
                placeholder="Delivery Address" 
                required 
              />
              <button type="submit" className="place-order-btn">
                Place Order (${getTotal()})
              </button>
            </form>
          )}
        </aside>
      </div>
    </div>
  );
}

export default App;
