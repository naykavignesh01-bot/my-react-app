import ProductCard from "./ProductCard";

function ProductList({ products, addToCart, toggleWishlist }) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
          toggleWishlist={toggleWishlist}
        />
      ))}
    </div>
  );
}

export default ProductList;