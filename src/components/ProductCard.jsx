import { useState } from "react";

function ProductCard({ product, addToCart, toggleWishlist }) {
  const [wishAdded, setWishAdded] = useState(false);

  const handleWishlist = () => {
    toggleWishlist(product);
    setWishAdded(!wishAdded);
  };

  return (
    <div className="card">
      
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>
      <p>{product.category}</p>
      
      <p className="price">₹{product.price}</p>

      {/* ⭐ WISHLIST BADGE */}
      {wishAdded && (
        <span className="wishlist-badge">
          ⭐ Wishlist-1
        </span>
      )}

      <div className="btns">

        <button onClick={() => addToCart(product)}>
          🛒 Add to Cart
        </button>

        <button onClick={handleWishlist}>
          ⭐ Wishlist
        </button>

      </div>
    </div>
  );
}

export default ProductCard;