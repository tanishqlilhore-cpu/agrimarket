import { useState } from "react";

const crops_Tanishq = [
  { id: 1, name: "Rice", price: 50 },
  { id: 2, name: "Wheat", price: 40 },
  { id: 3, name: "Tomato", price: 30 },
];

function Products_24BKT0098({ cart, setCart }) {
  const [search_Tanishq, setSearch_Tanishq] = useState("");

  const filtered = crops_Tanishq.filter(item =>
    item.name.toLowerCase().includes(search_Tanishq.toLowerCase())
  );

  return (
    <div className="products">
      <h3>AgriMarket by Tanishq Lilhore</h3>

      <input
        placeholder="Search crops..."
        onChange={(e) => setSearch_Tanishq(e.target.value)}
      />

      <div className="grid">
        {filtered.map(item => (
          <div className="card" key={item.id}>
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>

            <button onClick={() => setCart([...cart, item])}>
              Add to Cart (24BKT0098)
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products_24BKT0098;