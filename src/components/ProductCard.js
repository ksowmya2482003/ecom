export default function ProductCard({ product, addToWishlist }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} width="150" height="150" />
      <h3>{product.title}</h3>
      <p>${product.price}</p>
      <button onClick={() => addToWishlist(product)}>Add to Wishlist</button>
    </div>
  );
}
