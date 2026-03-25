import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import '../css/cartshopping.css';

const initialItems = [
  {
    id: 1,
    name: 'Jersey Mexico Local 2024',
    category: 'Jerseys',
    size: 'L',
    price: 1299,
    qty: 1,
    image: '/images/jersey-mexico.jpg',
  },
  {
    id: 2,
    name: 'Sport running 3F',
    category: 'Calzado',
    size: 'M',
    price: 899,
    qty: 1,
    image: '/images/SLIDE 3.jpg',
  },
];

function Cart() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [items, setItems] = useState(initialItems);

  const showMenu = () => setIsMenuOpen(true);
  const hideMenu = () => setIsMenuOpen(false);
  const isLoggedIn = () => !!localStorage.getItem('authUser');

  const changeQty = (id, delta) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item,
      ),
    );
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = useMemo(
    () => items.reduce((acc, item) => acc + item.price * item.qty, 0),
    [items],
  );

  return (
    <div className="cart-page">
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
                <Link to="/cart">
                  <i className="fa-solid fa-cart-shopping"></i>
                </Link>
              </li>
            </ul>
          </div>
          <i className="bi bi-list" onClick={showMenu}></i>
        </nav>

        <div className="text-box">
          <h1>CARRITO DE COMPRAS</h1>
        </div>
      </section>

      <main className="cart-container">
        <section className="cart-items">
          <h3>TUS ARTICULOS</h3>

          {items.length === 0 && <p>No hay productos en el carrito.</p>}

          {items.map((item) => (
            <div className="cart-product" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="product-details">
                <h4>{item.name}</h4>
                <p>
                  Categoria: {item.category} | Talla: {item.size}
                </p>
                <div className="quantity-controls">
                  <button type="button" className="qty-btn" onClick={() => changeQty(item.id, -1)}>
                    -
                  </button>
                  <input type="number" value={item.qty} readOnly />
                  <button type="button" className="qty-btn" onClick={() => changeQty(item.id, 1)}>
                    +
                  </button>
                </div>
              </div>
              <div className="product-price">
                <span className="price">${(item.price * item.qty).toLocaleString()}</span>
                <button type="button" className="remove-btn" onClick={() => removeItem(item.id)}>
                  <i className="bi bi-trash"></i>
                </button>
              </div>
            </div>
          ))}
        </section>

        <aside className="cart-summary">
          <h3>RESUMEN</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toLocaleString()}</span>
          </div>
          <div className="summary-row">
            <span>Envio</span>
            <span>GRATIS</span>
          </div>
          <hr />
          <div className="summary-row total">
            <span>TOTAL</span>
            <span>${subtotal.toLocaleString()}</span>
          </div>
          <button type="button" className="checkout-btn">FINALIZAR COMPRA</button>
          <Link to="/store" className="keep-shopping">
            Seguir comprando
          </Link>
        </aside>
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

export default Cart;
