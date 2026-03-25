import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../css/profileStyle.css';

function Profile() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [photo, setPhoto] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(true);

  const showMenu = () => setIsMenuOpen(true);
  const hideMenu = () => setIsMenuOpen(false);
  const isLoggedIn = () => !!localStorage.getItem('authUser');

  useEffect(() => {
    if (isLoggedIn()) {
      const authUser = JSON.parse(localStorage.getItem('authUser'));
      fetch(`http://localhost:3000/profile/${encodeURIComponent(authUser.username)}`)
        .then(async (res) => {
          if (!res.ok) {
            throw new Error(`Error HTTP ${res.status}`);
          }

          const contentType = res.headers.get('content-type') || '';
          if (!contentType.includes('application/json')) {
            throw new Error('La respuesta del servidor no es JSON');
          }

          return res.json();
        })
        .then((response) => {
          if (response.success) {
            setUsername(response.user.usu_nameuser);
            setEmail(response.user.usu_mail || '');
            setPhoto(response.user.usu_photo || '');
            setAddress(response.user.usu_shipping_address || '');
          } else {
            setUsername(authUser.username || '');
            setEmail(authUser.email || '');
            setPhoto(authUser.photo || '');
            setAddress(authUser.address || '');
          }
          setLoading(false);
        })
        .catch((error) => {
          console.error('Error al realizar la solicitud:', error);
          setUsername(authUser.username || '');
          setEmail(authUser.email || '');
          setPhoto(authUser.photo || '');
          setAddress(authUser.address || '');
          setLoading(false);
        });
    } else {
      setLoading(false);
      alert('Debes iniciar sesion para acceder a tu perfil.');
      window.location.href = '/login';
    }
  }, []);
  return (
    <div className="profile-page">
      <section className="Profile-header">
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
        <h1>Mi Perfil</h1>
      </section>

      <main className="profile-layout">
        <aside className="col-profile">
          <div className="avatar-wrapper">
            <div className="avatar-circle">
              {photo ? <img src={photo} alt="Foto de perfil" /> : <i className="bi bi-person-fill"></i>}
            </div>
            <label htmlFor="change-photo" className="btn-change-photo" title="Cambiar foto">
              <i className="bi bi-camera"></i>
            </label>
            <input type="file" id="change-photo" hidden accept="image/*" />
          </div>
          {loading ? <p>Cargando datos...</p> : <h2>{username || 'Usuario'}</h2>}

          <p className="user-rank">Miembro Elite</p>

          <div className="mini-stats">
            <div className="m-stat">
              <span>PEDIDOS</span>
              <strong>12</strong>
            </div>
            <div className="m-stat">
              <span>PUNTOS</span>
              <strong>450</strong>
            </div>
          </div>

          <Link to="/login" className="btn-logout-simple">
            Cerrar Sesion
          </Link>
        </aside>

        <section className="col-form">
          <div className="inner-card">
            <h3>MIS DATOS</h3>
            <form className="profile-form-compact">
              <label>USUARIO</label>
              <input type="text" value={username} readOnly />

              <label>EMAIL</label>
              <input type="email" value={email} readOnly />

              <label>NUEVA CONTRASENA</label>
              <input type="password" value="********" readOnly />

              <label>DIRECCIÓN ENVIO</label>
              <input type="text" value={address} readOnly />

              <button type="submit" className="btn-blue-solid">
                ACTUALIZAR
              </button>
            </form>
          </div>
        </section>

        <aside className="col-shop">
          <h3>ACTIVIDAD</h3>

          <a href="#" className="shop-btn">
            <i className="bi bi-box-seam"></i>
            <span>Pedidos Pendientes</span>
            <i className="bi bi-chevron-right arrow"></i>
          </a>

          <a href="#" className="shop-btn">
            <i className="bi bi-clock-history"></i>
            <span>Historial de Compras</span>
            <i className="bi bi-chevron-right arrow"></i>
          </a>

          <a href="#" className="shop-btn">
            <i className="bi bi-heart"></i>
            <span>Wishlist</span>
            <i className="bi bi-chevron-right arrow"></i>
          </a>
        </aside>
      </main>

      <section className="footer">
        <h4>Sobre el equipo</h4>

        <div className="icon">
          <i className="bi bi-facebook"></i>
          <i className="bi bi-instagram"></i>
          <i className="bi bi-twitter"></i>
          <i className="bi bi-linkedin"></i>
        </div>
        <p>PWCI G054</p>
      </section>
    </div>
  );
}

export default Profile;
