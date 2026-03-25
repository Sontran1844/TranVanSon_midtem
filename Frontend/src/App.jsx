import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = 'http://localhost:5000/api/products';
// Link ảnh mặc định nếu người dùng không nhập hoặc link bị lỗi
const DEFAULT_IMAGE = 'https://via.placeholder.com/150?text=No+Image';

function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', image: '' });

  const fetchItems = async () => {
    try {
      const res = await axios.get(API_URL);
      setProducts(res.data);
    } catch (err) { console.error("Lỗi tải dữ liệu:", err); }
  };

  useEffect(() => { fetchItems(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.name || !form.price) return alert("Vui lòng nhập tên và giá!");
    
    // Nếu không nhập link ảnh, tự động gán ảnh mặc định
    const dataToSend = {
      ...form,
      image: form.image.trim() === '' ? DEFAULT_IMAGE : form.image
    };

    try {
      await axios.post(API_URL, dataToSend);
      setForm({ name: '', price: '', image: '' });
      fetchItems();
    } catch (err) { console.error("Lỗi khi thêm:", err); }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Xóa sản phẩm này?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchItems();
      } catch (err) { console.error("Lỗi khi xóa:", err); }
    }
  };

  return (
    <div className="app-container">
      <h1>Cửa hàng Công nghệ</h1>
      
      <form onSubmit={handleAdd} className="form-section">
        <input 
          className="form-input" 
          placeholder="Tên sản phẩm (ví dụ: iPhone 15)" 
          value={form.name} 
          onChange={e => setForm({...form, name: e.target.value})} 
        />
        <input 
          className="form-input" 
          type="number" 
          placeholder="Giá (USD)..." 
          value={form.price} 
          onChange={e => setForm({...form, price: e.target.value})} 
        />
        <input 
          className="form-input" 
          placeholder="Dán link ảnh vào đây..." 
          value={form.image} 
          onChange={e => setForm({...form, image: e.target.value})} 
        />
        <button type="submit" className="btn-add">Thêm vào kho</button>
      </form>

      <ul className="product-list">
        {products.map(p => (
          <li key={p.id} className="product-item">
            <div className="product-info">
              {/* Thêm onError để xử lý link ảnh bị hỏng */}
              <img 
                src={p.image || DEFAULT_IMAGE} 
                alt={p.name} 
                className="product-img" 
                onError={(e) => { e.target.src = DEFAULT_IMAGE; }}
              />
              <div className="product-details">
                <h3>{p.name}</h3>
                <span className="product-price">
                  ${Number(p.price).toLocaleString()}
                </span>
              </div>
            </div>
            <button onClick={() => handleDelete(p.id)} className="btn-delete">Xóa</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;