
import { useState, useEffect } from 'react';
import axios from 'axios';
import Product from './components/Products';
import styles from './App.module.css';

function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: '',
    price: '',
    description: '',
    image: ''
  });

  const [search, setSearch] = useState('');
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API = 'http://localhost:3000/products';

  async function getProducts() {
    try {
      setLoading(true);
      const response = await axios.get(API);
      setProducts(response.data);
      setError('');
    } catch {
      setError('Не удалось загрузить товары');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getProducts();
  }, []);

  async function saveProduct(e) {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.price ||
      Number(form.price) <= 0 ||
      !form.description.trim() ||
      !form.image.trim()
    ) {
      alert('Заполни все поля правильно!');
      return;
    }

    const product = {
      ...form,
      price: Number(form.price)
    };

    try {
      if (editId) {
        await axios.patch(`${API}/${editId}`, product);
      } else {
        await axios.post(API, product);
      }

      setForm({
        name: '',
        price: '',
        description: '',
        image: ''
      });

      setEditId(null);
      await getProducts();

    } catch {
      setError('Ошибка при сохранении товара');
    }
  }

  function editProduct(product) {
    setForm({
      name: product.name,
      price: product.price,
      description: product.description,
      image: product.image
    });

    setEditId(product.id);
  }

  async function deleteProduct(id) {
    try {
      await axios.delete(`${API}/${id}`);
      await getProducts();
    } catch {
      setError('Не удалось удалить товар');
    }
  }

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.app}>
      <h1>Mini Market</h1>

      <form onSubmit={saveProduct}>
        <input
          placeholder="Название товара"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="number"
          placeholder="Цена"
          value={form.price}
          onChange={e => setForm({ ...form, price: e.target.value })}
        />

        <input
          placeholder="Описание"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
        />

        <input
          placeholder="Ссылка на изображение"
          value={form.image}
          onChange={e => setForm({ ...form, image: e.target.value })}
        />

        <button type="submit">
          {editId ? 'Сохранить изменения' : 'Добавить товар'}
        </button>
      </form>

      <input
        placeholder="Поиск товара..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {loading && <p>Загрузка...</p>}
      {error && <p>{error}</p>}

      <div className={styles.products}>
        {filteredProducts.map(product => (
          <Product
            key={product.id}
            product={product}
            onEdit={editProduct}
            onDelete={deleteProduct}
          />
        ))}
      </div>

      {!loading && filteredProducts.length === 0 && (
        <p>Товары не найдены</p>
      )}
    </div>
  );
}

export default App;
