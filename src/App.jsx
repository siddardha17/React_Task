import React, { useEffect, useState } from 'react'
import './App.css'

const App = () => {
  const [product, setproduct] = useState([]);
  const [categories, setcategories] = useState([]);
  const [selectedCategory, setselectedCategory] = useState('all');
  const [cart, setcart] = useState([]);
  const [showCart, setshowCart] = useState(false);

  useEffect(()=>{
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => setproduct(data));
    
    fetch('https://fakestoreapi.com/products/categories')
      .then(response => response.json())
      .then(data => setcategories(data));
  }, []);

  // Filter products based on selected category
  const filteredProducts = selectedCategory === 'all' 
    ? product 
    : product.filter(item => item.category === selectedCategory);

  // Add item to cart
  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
      setcart(cart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setcart([...cart, { ...item, quantity: 1 }]);
    }
  };

  // Remove item from cart
  const removeFromCart = (itemId) => {
    setcart(cart.filter(cartItem => cartItem.id !== itemId));
  };

  // Update quantity
  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
    } else {
      setcart(cart.map(cartItem =>
        cartItem.id === itemId ? { ...cartItem, quantity } : cartItem
      ));
    }
  };

  // Calculate total
  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="app-container">
      {/* Header with Cart Icon */}
      <header className="header">
        <h1>Clothing Store</h1>
        <button className="cart-btn" onClick={() => setshowCart(!showCart)}>
          🛒 Cart ({cartCount})
        </button>
      </header>

      {/* Cart Sidebar */}
      {showCart && (
        <div className="cart-sidebar">
          <div className="cart-header">
            <h2>Shopping Cart</h2>
            <button className="close-btn" onClick={() => setshowCart(false)}>✕</button>
          </div>
          
          {cart.length === 0 ? (
            <p className="empty-cart">Your cart is empty</p>
          ) : (
            <>
              <div className="cart-items">
                {cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.title} />
                    <div className="cart-item-details">
                      <h4>{item.title}</h4>
                      <p className="price">${item.price}</p>
                      <div className="quantity-control">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                      </div>
                      <p className="item-total">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                  </div>
                ))}
              </div>
              <div className="cart-footer">
                <div className="cart-total">
                  <strong>Total: ${cartTotal.toFixed(2)}</strong>
                </div>
                <button className="checkout-btn">Proceed to Checkout</button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Category Filter */}
      <div className="category-filter">
        <button 
          className={`category-btn ${selectedCategory === 'all' ? 'active' : ''}`}
          onClick={() => setselectedCategory('all')}
        >
          All Products
        </button>
        {categories.map(category => (
          <button
            key={category}
            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setselectedCategory(category)}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="products-container">
        {filteredProducts.map(item => (
          <div key={item.id} className="product-card">
            <div className="product-image">
              <img src={item.image} alt={item.title} />
            </div>
            <div className="product-info">
              <h3>{item.title}</h3>
              <p className="category">{item.category}</p>
              <p className="description">{item.description.substring(0, 80)}...</p>
              <div className="product-footer">
                <span className="price">${item.price}</span>
                <button 
                  className="add-to-cart-btn"
                  onClick={() => addToCart(item)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App