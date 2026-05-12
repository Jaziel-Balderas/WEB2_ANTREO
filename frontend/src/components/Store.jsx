import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../css/storeStyle.css';

function Store() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:3000/products')
      .then((res) => {
        if (res.data.success) {
          setProducts(res.data.products || []);
        }
      })
      .catch((err) => console.error('Error al cargar productos:', err.message));
  }, []);

  const showMenu = () => setIsMenuOpen(true);
  const hideMenu = () => setIsMenuOpen(false);
  const isLoggedIn = () => !!localStorage.getItem('authUser');

  const handleAddToCart = async (product) => {
    if (!isLoggedIn()) {
      alert('Debes iniciar sesion antes de comprar.');
      navigate('/login');
      return;
    }

    const authUser = JSON.parse(localStorage.getItem('authUser'));

    try {
      const res = await axios.post('http://localhost:3000/cart', {
        username: authUser.username,
        productId: product._id,
        nameproduct: product.nameproduct,
        category: product.category,
        price: product.price,
        photo_product: product.photo_product,
        qty: 1,
      });

      alert(res.data.message || 'Producto agregado al carrito');
    } catch (err) {
      console.error('Error carrito:', err);
      alert(err.response?.data?.message || 'Error al añadir al carrito');
    }
  };

  const handleCartAccess = (e) => {
    if (!isLoggedIn()) {
      e.preventDefault();
      alert('Debes iniciar sesion para acceder al carrito.');
      navigate('/login');
    }
  };

  const filteredProducts =
    activeCategory === 'all'
      ? products
      : products.filter((item) => item.category === activeCategory);

  const handleAddToWishlist = async (product) => {
    if (!isLoggedIn()) {
      alert('Debes iniciar sesion para guardar favoritos.');
      navigate('/login');
      return;
    }

    const authUser = JSON.parse(localStorage.getItem('authUser'));

    try {
      const res = await axios.post('http://localhost:3000/wishlist', {
        username: authUser.username,
        productId: product._id,
        nameproduct: product.nameproduct,
        category: product.category,
        price: product.price,
        photo_product: product.photo_product,
      });

      alert(res.data.message || 'Producto guardado en wishlist');
    } catch (err) {
      console.error('Error wishlist:', err);
      alert(err.response?.data?.message || 'Error al guardar en wishlist');
    }
  };

  return (
    <div className="store-page">
      <section className="header">
        <nav>
          <div className="nav-link" id="navLink" style={{ right: isMenuOpen ? '0' : '-200px' }}>
            <i className="bi bi-x-circle" onClick={hideMenu}></i>
            <ul>
              <li>
                <Link to="/">
                  <i className="fa-solid fa-house"></i>
                </Link>
              </li>
              <li>
                <Link to="/store">
                  <i className="fa-solid fa-store"></i>
                </Link>
              </li>
              <li>
                <Link to="/contact">
                  <i className="fa-solid fa-phone"></i>
                </Link>
              </li>
              <li id="loginItem">
                <Link to={isLoggedIn() ? "/profile" : "/login"}>
                  <i className="fa-solid fa-user"></i>
                </Link>
              </li>
              <li>
                <Link to="/cart" onClick={handleCartAccess}>
                  <i className="fa-solid fa-cart-shopping"></i>
                </Link>
              </li>
            </ul>
          </div>
          <i className="bi bi-list" onClick={showMenu}></i>
        </nav>

        <div className="text-box">
          <h1>PRODUCTOS</h1>
        </div>
      </section>

      <main className="store-container">
        <aside className="filters-sidebar">
          <h2>Categorias</h2>
          <ul className="category-list">
            {[
              { key: 'all', label: 'Todos los Productos' },
              { key: 'Jerseys', label: 'Jerseys' },
              { key: 'Calzado', label: 'Calzado' },
              { key: 'Accesorios', label: 'Accesorios' },
            ].map((cat) => (
              <li key={cat.key}>
                <a
                  href="#"
                  className={activeCategory === cat.key ? 'active' : ''}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveCategory(cat.key);
                  }}
                >
                  {cat.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <section className="products-grid">
          {filteredProducts.length === 0 && <p>No hay productos disponibles.</p>}
          {filteredProducts.map((product) => (
            <div className="product-card" key={product._id}>
              <div className="product-image">
                {product.photo_product ? (
                  <img src={product.photo_product} alt={product.nameproduct} />
                ) : (
                  <span>Sin imagen</span>
                )}
              </div>
              <div className="product-info">
                <span>{product.category}</span>
                <h4>{product.nameproduct}</h4>
                <p className="price">${Number(product.price).toLocaleString('es-MX')}</p>
                <div className="product-actions">
                  <button type="button" className="add-btn" onClick={() => handleAddToCart(product)}>Agregar al carrito</button>
                  <button
                    type="button"
                    className="wishlist-btn"
                    title="Agregar a wishlist"
                    onClick={() => handleAddToWishlist(product)}
                  >
                    <i className="bi bi-heart"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>
      </main>
      <section className="footer">
        <div className="icon">
          <i className="bi bi-facebook"></i>
          <i className="bi bi-instagram"></i>
          <i className="bi bi-tiktok"></i>
        </div>
        <p>LA CASACA</p>
      </section>
    </div>
  );
}

export default Store;
