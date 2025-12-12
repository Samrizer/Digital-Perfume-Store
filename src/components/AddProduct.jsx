import { useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost/perfume-backend/api";

function AddProduct({ onAdded }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append("name", name);
    fd.append("description", description);
    fd.append("price", price);
    if (image) fd.append("image", image);

    try {
      const res = await axios.post(`${API_BASE}/create.php`, fd, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      if (res.data.success) {
        alert("Product added");
        setName(""); setDescription(""); setPrice(""); setImage(null);
        if (onAdded) onAdded();
      } else {
        alert("Error adding product");
      }
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  return (
    <form onSubmit={submit}>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" required />
      <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" />
      <input value={price} onChange={e => setPrice(e.target.value)} placeholder="Price" type="number" step="0.01" required />
      <input type="file" accept="image/*" onChange={e => setImage(e.target.files[0])} />
      <button type="submit">Add Product</button>
    </form>
  );
}

export default AddProduct;
