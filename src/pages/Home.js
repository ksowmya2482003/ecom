import { useState } from "react";
import ProductCard from "../components/ProductCard";

// --- Added category field to each product ---
const productsData = [
  { id: 1, title: "Lipstick", price: 59.99, image: "/images/b1.webp", category: "Beauty" },
  { id: 2, title: "Stylish Shoes",       price: 79.99, image: "/images/s3shoes.webp", category: "Footwear" },
  { id: 3, title: "Lipstick Set",        price: 19.99, image: "/images/b2.webp", category: "Beauty" },
  { id: 4, title: "Non-stick Pan",       price: 29.99, image: "/images/k1nonsticky.webp", category: "Kitchen" },
  { id: 5, title: "Note",       price: 9.99,  image: "/images/note.webp", category: "Stationery" },
  { id: 6, title: "wedding Gown",        price: 89.99, image: "/images/d1w.webp", category: "Dress" },
  { id: 7, title: "Saree", price: 59.99, image: "/images/d3saree.webp", category: "Dress" },
  { id: 8, title: "Foundation", price: 100.99, image: "/images/b3.webp", category: "Beauty" },
  { id: 9, title: "Cup set", price: 59.99, image: "/images/cup.webp", category: "Kitchen" },
  { id: 10, title: "skill saree", price: 59.99, image: "/images/d4saree.webp", category: "Dress" },
  { id: 11, title: "Heel", price: 59.99, image: "/images/s2heels.jfif", category: "Footwear" },
  { id: 12, title: "plate", price: 59.99, image: "/images/k2plate.jfif", category: "Kitchen" },
   { id: 13, title: " Grand slipper", price: 59.99, image: "/images/s1grand.webp", category:"Footwear" }, 
   { id: 14, title: " Pen", price: 59.99, image: "/images/pen1.webp", category:"Stationery" }, 
];

export default function Home({ addToWishlist, searchTerm }) {
  // --- NEW: selected category state ---
  const [selectedCat, setSelectedCat] = useState("All");

  // Category options for dropdown
  const categories = ["All", "Dress", "Footwear", "Beauty", "Kitchen", "Stationery"];

  // --- Filter products by search text and selected category ---
  const filtered = productsData.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCat = selectedCat === "All" || p.category === selectedCat;
    return matchSearch && matchCat;
  });

  return (
    <div className="container">
      <h2>Products</h2>

      {/* --- NEW: Category filter dropdown --- */}
      <div style={{ marginBottom: 20 }}>
        <label style={{ marginRight: 10 }}>Category:</label>
        <select value={selectedCat} onChange={(e) => setSelectedCat(e.target.value)}>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="product-grid">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} addToWishlist={addToWishlist} />
        ))}
        {filtered.length === 0 && <p>No products found.</p>}
      </div>
    </div>
  );
}
