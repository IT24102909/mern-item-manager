import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    discount: ""
  });

  const API_URL = "http://localhost:5000/api/items";

  // Fetch all items
  const fetchItems = async () => {
    try {
      const res = await axios.get(API_URL);
      setItems(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(API_URL, formData);
      setFormData({ name: "", price: "", discount: "" });
      fetchItems();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Item</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Item Name"
          value={formData.name}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="number"
          name="discount"
          placeholder="Discount %"
          value={formData.discount}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">Add Item</button>
      </form>

      <h2>Items</h2>

      {items.length === 0 ? (
        <p>No items yet</p>
      ) : (
        items.map((item) => (
          <div key={item._id}>
            <p>
              {item.name} - ${item.price} - {item.discount ?? 0}%
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default App;