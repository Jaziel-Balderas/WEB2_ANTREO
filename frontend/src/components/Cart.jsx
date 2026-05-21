import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import '../css/cartshopping.css';

function Cart() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [items, setItems] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [cardData, setCardData] = useState({ numero: '', nombre: '', expiracion: '', cvv: '' });
  const [errors, setErrors] = useState({});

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

  const formatCardNumber = (value) => {
    return value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  };

  const formatExpiracion = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) return digits.slice(0, 2) + '/' + digits.slice(2);
    return digits;
  };

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    let formatted = value;
    if (name === 'numero') formatted = formatCardNumber(value);
    if (name === 'expiracion') formatted = formatExpiracion(value);
    if (name === 'cvv') formatted = value.replace(/\D/g, '').slice(0, 4);
    setCardData((prev) => ({ ...prev, [name]: formatted }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateCard = () => {
    const newErrors = {};
    const digits = cardData.numero.replace(/\s/g, '');
    if (digits.length !== 16) newErrors.numero = 'El número debe tener 16 dígitos';

    if (!cardData.nombre.trim()) newErrors.nombre = 'El nombre es obligatorio';
    else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(cardData.nombre)) newErrors.nombre = 'Solo se permiten letras';

    const [mm, yy] = cardData.expiracion.split('/');
    const now = new Date();
    const mes = parseInt(mm, 10);
    const anio = 2000 + parseInt(yy, 10);
    if (!mm || !yy || mes < 1 || mes > 12) {
      newErrors.expiracion = 'Formato inválido (MM/AA)';
    } else if (anio < now.getFullYear() || (anio === now.getFullYear() && mes < now.getMonth() + 1)) {
      newErrors.expiracion = 'La tarjeta está vencida';
    }

    if (cardData.cvv.length < 3) newErrors.cvv = 'El CVV debe tener 3 o 4 dígitos';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCheckout = () => {
    if (items.length === 0) {
      alert('Tu carrito está vacío.');
      return;
    }
    setCardData({ numero: '', nombre: '', expiracion: '', cvv: '' });
    setErrors({});
    setShowModal(true);
  };

  const handleConfirmarPago = async () => {
    if (!validateCard()) return;
    const authUser = JSON.parse(localStorage.getItem('authUser'));
    try {
      const res = await axios.post('http://localhost:3000/pedidos', { username: authUser.username });
      if (res.data.success) {
        setItems([]);
        setShowModal(false);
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

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3>DATOS DE PAGO</h3>
            <p className="modal-subtitle">Total a pagar: <strong>${subtotal.toLocaleString()}</strong></p>

            <div className="modal-field">
              <label>NÚMERO DE TARJETA</label>
              <input
                type="text"
                name="numero"
                placeholder="0000 0000 0000 0000"
                value={cardData.numero}
                onChange={handleCardChange}
                className={errors.numero ? 'input-error' : ''}
              />
              {errors.numero && <span className="field-error">{errors.numero}</span>}
            </div>

            <div className="modal-field">
              <label>NOMBRE DEL TITULAR</label>
              <input
                type="text"
                name="nombre"
                placeholder="Como aparece en la tarjeta"
                value={cardData.nombre}
                onChange={handleCardChange}
                className={errors.nombre ? 'input-error' : ''}
              />
              {errors.nombre && <span className="field-error">{errors.nombre}</span>}
            </div>

            <div className="modal-row">
              <div className="modal-field">
                <label>VENCIMIENTO</label>
                <input
                  type="text"
                  name="expiracion"
                  placeholder="MM/AA"
                  value={cardData.expiracion}
                  onChange={handleCardChange}
                  className={errors.expiracion ? 'input-error' : ''}
                />
                {errors.expiracion && <span className="field-error">{errors.expiracion}</span>}
              </div>
              <div className="modal-field">
                <label>CVV</label>
                <input
                  type="password"
                  name="cvv"
                  placeholder="•••"
                  value={cardData.cvv}
                  onChange={handleCardChange}
                  className={errors.cvv ? 'input-error' : ''}
                />
                {errors.cvv && <span className="field-error">{errors.cvv}</span>}
              </div>
            </div>

            <div className="modal-actions">
              <button type="button" className="btn-cancelar" onClick={() => setShowModal(false)}>
                CANCELAR
              </button>
              <button type="button" className="btn-pagar" onClick={handleConfirmarPago}>
                PAGAR
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
