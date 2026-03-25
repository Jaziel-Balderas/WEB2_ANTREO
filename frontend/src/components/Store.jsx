import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../css/storeStyle.css';

const products = [
  {
    id: 1,
    category: 'jerseys',
    label: 'Futbol',
    name: 'Jersey Seleccion Mexico 2024',
    price: '$1,799',
    image: '/images/jersey-mexico.jpg',
    isNew: true,
  },
  {
    id: 2,
    category: 'calzado',
    label: 'Running',
    name: 'Tenis Speed Pro',
    price: '$2,499',
    image: '/images/tenis-running.jpg',
    isNew: false,
  },
  {
    id: 3,
    category: 'calzado',
    label: 'Futbol',
    name: 'Adidas F50 Club FG/MG',
    price: '$1,510',
    image: '/images/adidasf50.jpg',
    isNew: false,
  },
];

function Store() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const navigate = useNavigate();

  const showMenu = () => setIsMenuOpen(true);
  const hideMenu = () => setIsMenuOpen(false);
  const isLoggedIn = () => !!localStorage.getItem('authUser');

  const handleBuyClick = () => {
    if (!isLoggedIn()) {
      alert('Debes iniciar sesion antes de comprar.');
      navigate('/login');
      return;
    }

    alert('Producto agregado al carrito (demo).');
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
            <li>
              <a
                href="#"
                className={activeCategory === 'all' ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveCategory('all');
                }}
              >
                Todos los Productos
              </a>
            </li>
            <li>
              <a
                href="#"
                className={activeCategory === 'jerseys' ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveCategory('jerseys');
                }}
              >
                Jerseys de Futbol
              </a>
            </li>
            <li>
              <a
                href="#"
                className={activeCategory === 'calzado' ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveCategory('calzado');
                }}
              >
                Tenis y Calzado
              </a>
            </li>
          </ul>
        </aside>

        <section className="products-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                {product.isNew && <span className="badge">Nuevo</span>}
              </div>
              <div className="product-info">
                <span>{product.label}</span>
                <h4>{product.name}</h4>
                <p className="price">{product.price}</p>
                <button type="button" className="add-btn" onClick={handleBuyClick}>Agregar al carrito</button>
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
