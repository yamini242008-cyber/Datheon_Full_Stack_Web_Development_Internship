import { useState, useEffect } from "react";
import {
  ShoppingBag, Search, Heart, ArrowRight,
  ShoppingCart, Star, Truck, ShieldCheck, RefreshCw
} from "lucide-react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState(() => {
  const savedCart = localStorage.getItem("nexacart-cart");
  return savedCart ? JSON.parse(savedCart) : [];
});
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error("Product loading error:", err))
      .finally(() => setLoading(false));
  }, []);
useEffect(() => {
  localStorage.setItem("nexacart-cart", JSON.stringify(cart));
}, [cart]);
  
const addToCart = (product) => {
  setCart((previousCart) => {
    const existingProduct = previousCart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      return previousCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [
      ...previousCart,
      {
        ...product,
        quantity: 1
      }
    ];
  });

  console.log("Product added:", product.title);
};


  const filteredProducts = products.filter(product => {
    const matchesCategory =
      category === "all" || product.category === category;
    const matchesSearch =
      product.title.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
);

const tax = subtotal * 0.05;

const shipping = subtotal === 0 || subtotal >= 100 ? 0 : 8;

const total = subtotal + tax + shipping;

  return (
    <div className="app">
      <div className="announcement">
        FREE SHIPPING ON ORDERS OVER $100
      </div>

      <header className="navbar">
        <a className="logo" href="#">
          <ShoppingBag size={29} />
          <span>NEXA<span className="logo-accent">CART</span></span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#products">Shop</a>
          <a href="#about">About</a>
        </nav>

        <div className="nav-actions">
          <div className="search-box">
            <Search size={18} />
            <input
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <button className="icon-btn" onClick={() => setWishlist([])} title="Clear wishlist">
            <Heart size={21} />
          </button>

          <button className="icon-btn cart-button" onClick={() => setCartOpen(true)}>
            <ShoppingCart size={22} />
            <span className="cart-count">{cartCount}</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">THE NEW COLLECTION 2026</span>
            <h1>Find Your<br />Next <span>Favorite.</span></h1>
            <p>
              Discover products you'll love. Explore a world of
              style, technology and everyday essentials.
            </p>
            <a href="#products" className="shop-btn">
              Explore Collection <ArrowRight size={19} />
            </a>
            <div className="hero-note">
              <span>✦</span> Curated products. Better experiences.
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-circle"></div>
            <div className="hero-card">
              <ShoppingBag size={110} strokeWidth={1} />
              <span>SHOP YOUR WAY</span>
            </div>
            <div className="floating-tag">Discover More ✦</div>
          </div>
        </section>

        <section className="benefits" id="about">
          <div><Truck /><span><b>Free Shipping</b><small>On selected orders</small></span></div>
          <div><ShieldCheck /><span><b>Secure Shopping</b><small>Safe experience</small></span></div>
          <div><RefreshCw /><span><b>Easy Returns</b><small>Hassle-free process</small></span></div>
        </section>

        <section className="products-section" id="products">
          <div className="section-heading">
            <div>
              <span className="eyebrow">OUR COLLECTION</span>
              <h2>Explore Products<span>.</span></h2>
              <p>Find something you'll love.</p>
            </div>
            <span className="product-total">{filteredProducts.length} PRODUCTS</span>
          </div>

          <div className="filters">
            {[
              ["all", "All Products"],
              ["electronics", "Electronics"],
              ["jewelery", "Jewelry"],
              ["men's clothing", "Men"],
              ["women's clothing", "Women"]
            ].map(([value, label]) => (
              <button
                key={value}
                className={category === value ? "filter active" : "filter"}
                onClick={() => setCategory(value)}
              >
                {label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="loading">Loading your collection...</div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map(product => (
                <article className="product-card" key={product.id}>
                  <div className="product-image">
                    <img src={product.image} alt={product.title} />
                    <button
                      className="wishlist-btn"
                      onClick={() => setWishlist(prev =>
                        prev.includes(product.id)
                          ? prev.filter(id => id !== product.id)
                          : [...prev, product.id]
                      )}
                    >
                      <Heart
                        size={19}
                        fill={wishlist.includes(product.id) ? "#e45b70" : "none"}
                      />
                    </button>
                  </div>
                  <div className="product-info">
                    <span className="product-category">{product.category}</span>
                    <h3>{product.title}</h3>
                    <div className="rating">
                      <Star size={15} fill="#f5b942" color="#f5b942" />
                      {product.rating?.rate} ({product.rating?.count})
                    </div>
                    <div className="product-bottom">
                      <strong>${product.price.toFixed(2)}</strong>
                      <button onClick={() => addToCart(product)}>
                        <ShoppingBag size={17} /> Add
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer>
        <h2>NEXACART.</h2>
        <p>Discover more. Shop smarter.</p>
        <small>© 2026 NEXACART. All rights reserved.</small>
      </footer>

      {cartOpen && (
        <div className="cart-overlay" onClick={() => setCartOpen(false)}>
          <div className="cart-drawer" onClick={e => e.stopPropagation()}>
            <div className="cart-header">
              <h2>Your Shopping Bag ({cartCount})</h2>
              <button onClick={() => setCartOpen(false)}>✕</button>
            </div>
            {cart.length === 0 ? (
              <p className="empty-cart">Your cart is empty.</p>
            ) : cart.map(item => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} />
                <div>
                  <b>{item.title}</b>
                  <p>${item.price.toFixed(2)}</p>
                  <div className="quantity">
                    <button onClick={() => setCart(prev =>
                      prev.map(i => i.id === item.id
                        ? { ...i, quantity: Math.max(1, i.quantity - 1) }
                        : i)
                    )}>−</button>
                    {item.quantity}
                    <button onClick={() => addToCart(item)}>+</button>
                    <button onClick={() => setCart(prev =>
                      prev.filter(i => i.id !== item.id)
                    )}>Remove</button>
                  </div>
                </div>
              </div>
            ))}
            
<div className="cart-total">
  <p>
    Subtotal: <strong>${subtotal.toFixed(2)}</strong>
  </p>

  <p>
    Tax (5%): <strong>${tax.toFixed(2)}</strong>
  </p>

  <p>
    Shipping: <strong>
      {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
    </strong>
  </p>

  <hr />

  <h3>Total: ${total.toFixed(2)}</h3>
</div>

{cart.length > 0 && (
  <button
    className="checkout-btn"
    onClick={() => {
      setCartOpen(false);
      setCheckoutOpen(true);
    }}
  >
    Proceed to Checkout
  </button>
)}

      {checkoutOpen && (
        <div className="cart-overlay">
          <div className="cart-drawer checkout-form">
            {orderPlaced ? (
              <>
                <h2>Order Confirmed!</h2>
                <p>Thank you for shopping with NEXACART.</p>
                <button
                  className="checkout-btn"
                  onClick={() => {
                    setOrderPlaced(false);
                    setCheckoutOpen(false);
                    setCart([]);
                  }}
                >
                  Continue Shopping
                </button>
              </>
            ) : (
              <>
                <div className="cart-header">
                  <h2>Checkout</h2>
                  <button onClick={() => setCheckoutOpen(false)}>✕</button>
                </div>

                <form onSubmit={(e) => {
                  e.preventDefault();
                  setOrderPlaced(true);
                }}>
                  <label>Full Name</label>
                  <input type="text" placeholder="Enter your name" required />

                  <label>Email Address</label>
                  <input type="email" placeholder="Enter your email" required />

                  <label>Delivery Address</label>
                  <textarea placeholder="Enter your full address" required />

                  <h3>Order Total: ${total.toFixed(2)}</h3>

                  <button type="submit" className="checkout-btn">
                    Place Order
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

          </div>
        </div>
      )}
    </div>
  );
}

export default App;
