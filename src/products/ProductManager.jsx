import { useEffect, useState } from 'react';
import api, { errorMessage } from '../api.js';

const EMPTY_PRODUCT = {
  _id: '',
  productname: '',
  productcode: '',
  category: '',
  manufacturer: '',
  manufacturingdate: '',
};

const FIELDS = [
  { name: '_id', label: 'Product ID', placeholder: 'P-001' },
  { name: 'productname', label: 'Product name', placeholder: 'Ceiling fan' },
  { name: 'productcode', label: 'Product code', placeholder: 'CF-100' },
  { name: 'category', label: 'Category', placeholder: 'Electrical' },
  { name: 'manufacturer', label: 'Manufacturer', placeholder: 'Sample Manufacturer' },
  { name: 'manufacturingdate', label: 'Manufacturing date', type: 'date' },
];

const ProductManager = () => {
  const [products, setProducts] = useState([]);
  const [product, setProduct] = useState(EMPTY_PRODUCT);
  const [loadingList, setLoadingList] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    api
      .get('/getproduct')
      .then((response) => setProducts(response.data.data))
      .catch((err) => setError(errorMessage(err)))
      .finally(() => setLoadingList(false));
  }, []);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setNotice('');
    try {
      const response = await api.post('/postproduct', product);
      // Use the product returned by the API (trimmed and saved), not the local form state.
      setProducts((current) => [...current, response.data.data]);
      setProduct(EMPTY_PRODUCT);
      setNotice(response.data.message);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    setError('');
    setNotice('');
    try {
      const response = await api.delete(`/deleteproduct/${encodeURIComponent(id)}`);
      setProducts((current) => current.filter((item) => item._id !== id));
      setNotice(response.data.message);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <>
      {error && <div className="alert error" role="alert">{error}</div>}
      {notice && <div className="alert success">{notice}</div>}

      <section className="card">
        <h2>Add a product</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {FIELDS.map((field) => (
              <label key={field.name}>
                {field.label}
                <input
                  type={field.type || 'text'}
                  name={field.name}
                  placeholder={field.placeholder}
                  value={product[field.name]}
                  onChange={handleChange}
                  required
                />
              </label>
            ))}
          </div>
          <button type="submit" disabled={saving}>
            {saving ? 'Saving...' : 'Add product'}
          </button>
        </form>
      </section>

      <section className="card">
        <h2>Products</h2>
        {loadingList && <p className="muted">Loading products...</p>}
        {!loadingList && products.length === 0 && <p className="muted">No products yet.</p>}
        {products.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Code</th>
                <th>Category</th>
                <th>Manufacturer</th>
                <th>Manufactured</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {products.map((item) => (
                <tr key={item._id}>
                  <td>{item._id}</td>
                  <td>{item.productname}</td>
                  <td>{item.productcode}</td>
                  <td>{item.category}</td>
                  <td>{item.manufacturer}</td>
                  <td>{item.manufacturingdate}</td>
                  <td>
                    <button
                      type="button"
                      className="danger"
                      onClick={() => handleDelete(item._id)}
                      disabled={deletingId === item._id}
                    >
                      {deletingId === item._id ? 'Deleting...' : 'Delete'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  );
};

export default ProductManager;
