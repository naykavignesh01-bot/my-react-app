import { useState, useMemo } from "react";
import products from "./data/products";

import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const [isCartOpen, setIsCartOpen] = useState(false);

  // ➕ Add to cart
  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  // ❤️ Wishlist toggle
  const toggleWishlist = (product) => {
    setWishlist((prev) =>
      prev.find((p) => p.id === product.id)
        ? prev.filter((p) => p.id !== product.id)
        : [...prev, product]
    );
  };

  // 🔍 Filter products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) =>
        category === "All" ? true : p.category === category
      )
      .filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
  }, [search, category]);

  const removeFromCart = (productId) => {
  setCart((prev) => prev.filter((item) => item.id !== productId));
};

  return (
    <div className="app">

      {/* TOP BAR */}
      <div className="top-bar">

        <h1>Product Search & Filter 🛍️</h1>

        <div className="actions">

          <button
            className="cart-btn"
            onClick={() => setIsCartOpen(!isCartOpen)}
          >
            🛒 Cart ({cart.length})
          </button>

          <div className="wishlist-count">
            ⭐ Wishlist: {wishlist.length}
          </div>

        </div>

      </div>

      {/* SEARCH + FILTER */}
      <SearchBar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
      />

      {/* PRODUCTS */}
      <ProductList
        products={filteredProducts}
        addToCart={addToCart}
        toggleWishlist={toggleWishlist}
      />

      {/* CART PANEL */}
      {isCartOpen && (
        <div className="cart-panel">
          <h2>🛒 Your Cart</h2>

          {cart.length === 0 ? (
            <p>Cart is empty</p>
          ) : (
            cart.map((item) => (
  <div key={item.id} className="cart-item">
    <img src={item.image} alt={item.name} />

    <div>
      <h4>{item.name}</h4>
      <p>₹{item.price}</p>
    </div>

    {/* 🗑 REMOVE BUTTON */}
    <button
      className="remove-btn"
      onClick={() => removeFromCart(item.id)}
    >
      ❌ Remove
    </button>
  </div>
))
          )}
        </div>
      )}

    </div>
  );
}

export default App;