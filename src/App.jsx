import { BrowserRouter, Navigate, NavLink, Route, Routes } from 'react-router-dom';
import ProductManager from './products/ProductManager.jsx';

function App() {
  return (
    <BrowserRouter>
      <header className="app-header">
        <h1>Product Manager</h1>
        <nav className="app-nav">
          <NavLink to="/products">Products</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/products" replace />} />
          <Route path="/products" element={<ProductManager />} />
          <Route path="*" element={<Navigate to="/products" replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
