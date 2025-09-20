export default function Wishlist({ wishlist }) {
  return (
    <div className="container">
      <h2>Your Wishlist</h2>
      {wishlist.length === 0 && <p>No items in wishlist.</p>}
      {wishlist.map((item, i) => (
        <div key={i}>{item.title} - ${item.price}</div>
      ))}
    </div>
  );
}
