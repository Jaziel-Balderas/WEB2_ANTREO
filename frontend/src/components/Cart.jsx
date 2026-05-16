import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import '../css/cartshopping.css';

function Cart() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [items, setItems] = useState([]);

  const showMenu = () => setIsMenuOpen(true);
  const hideMenu = () => setIsMenuOpen(false);
  const isLoggedIn = () => !!localStorage.getItem('authUser');

  const fetchCart = async () => {
    const authUser = JSON.parse(localStorage.getItem('authUser'));
    if (!authUser) return;

    try {
      const res = await axios.get(`http://localhost:3000/cart/${encodeURIComponent(authUser.username)}`);
      if (res.data.success) {
        setItems(res.data.items || []);
      }
    } catch (err) {
      console.error('Error al cargar carrito:', err);
    }
  };

  useEffect(() => {
    if (!isLoggedIn()) {
      alert('Debes iniciar sesion para ver el carrito.');
      window.location.href = '/login';
      return;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchCart();
  }, []);

  const changeQty = async (productId, delta) => {
    const authUser = JSON.parse(localStorage.getItem('authUser'));
    const item = items.find((item) => item.productId === productId);
    if (!item) return;

    const newQty = Math.max(1, item.qty + delta);
    try {
      await axios.put(`http://localhost:3000/cart/${encodeURIComponent(authUser.username)}/${encodeURIComponent(productId)}`, {
        qty: newQty,
      });
      setItems((prev) =>
        prev.map((item) =>
          item.productId === productId ? { ...item, qty: newQty } : item,
        ),
      );
    } catch (err) {
      console.error('Error al actualizar cantidad:', err);
    }
  };

  const removeItem = async (productId) => {
    const authUser = JSON.parse(localStorage.getItem('authUser'));
    try {
      const res = await axios.delete(`http://localhost:3000/cart/${encodeURIComponent(authUser.username)}/${encodeURIComponent(productId)}`);
      if (res.data.success) {
        setItems((prev) => prev.filter((item) => item.productId !== productId));
      }
    } catch (err) {
      console.error('Error al eliminar item del carrito:', err);
    }
  };

  const subtotal = useMemo(
    () => items.reduce((acc, item) => acc + item.price * item.qty, 0),
    [items],
  );

  const handleCheckout = async () => {
    if (items.length === 0) {
      alert('Tu carrito está vacío.');
      return;
    }
    const authUser = JSON.parse(localStorage.getItem('authUser'));
    try {
      const res = await axios.post('http://localhost:3000/pedidos', { username: authUser.username });
      if (res.data.success) {
        setItems([]);
        alert(`¡Compra realizada con éxito! Tu número de pedido es ${res.data.pedido_id}.`);
      } else {
        alert('Error al procesar la compra: ' + res.data.message);
      }
    } catch (err) {
      console.error('Error al finalizar compra:', err);
      alert('Error de conexión al procesar la compra.');
    }
  };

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
            <div className="cart-product" key={item.productId}>
              {item.photo_product ? (
                <img src={item.photo_product} alt={item.nameproduct} />
              ) : (
                <div className="placeholder-image">Sin imagen</div>
              )}
              <div className="product-details">
                <h4>{item.nameproduct}</h4>
                <p>
                  Categoria: {item.category}
                </p>
                <div className="quantity-controls">
                  <button type="button" className="qty-btn" onClick={() => changeQty(item.productId, -1)}>
                    -
                  </button>
                  <input type="number" value={item.qty} readOnly />
                  <button type="button" className="qty-btn" onClick={() => changeQty(item.productId, 1)}>
                    +
                  </button>
                </div>
              </div>
              <div className="product-price">
                <span className="price">${(item.price * item.qty).toLocaleString()}</span>
                <button type="button" className="remove-btn" onClick={() => removeItem(item.productId)}>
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
          <button type="button" className="checkout-btn" onClick={handleCheckout}>FINALIZAR COMPRA</button>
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
