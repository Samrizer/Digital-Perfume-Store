import { useEffect, useState } from "react";
import axios from "axios";
const API_BASE = "http://localhost/perfume-backend";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    axios.get(`${API_BASE}/api/read.php`).then(r => setProducts(r.data));
  }, []);
  return (
    <div>
      {products.map(p => (
        <div key={p.id}>
          <h3>{p.name}</h3>
          <p>{p.description}</p>
          <p>{p.price}</p>
          {p.image && (
            <img src={`${API_BASE}/uploads/${p.image}`} alt={p.name} style={{width:150}} />
          )}
        </div>
      ))}
    </div>
  );
}
