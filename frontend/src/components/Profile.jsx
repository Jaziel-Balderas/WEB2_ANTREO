import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../css/profileStyle.css';

function Profile() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [photo, setPhoto] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const [photoChanged, setPhotoChanged] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [wishlistItems, setWishlistItems] = useState([]);
  const [pendingOrders, setPendingOrders] = useState([]);
  const [historialPedidos, setHistorialPedidos] = useState([]);

  // Función para convertir imagen a Base64
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result); // Esto guarda la imagen como string
        setPhotoChanged(true);
      };
      reader.readAsDataURL(file);
    }
  };

  // Función para enviar los datos al backend
  const handleUpdate = async (e) => {
    e.preventDefault();
    const authUser = JSON.parse(localStorage.getItem('authUser'));

    const payload = {
      usu_nameuser: username,
      usu_mail: email,
      usu_shipping_address: address,
    };

    if (photoChanged) {
      payload.usu_photo = photo;
    }

    try {
      const response = await fetch(`http://localhost:3000/profile/update/${encodeURIComponent(authUser.username)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload), // Ahora sí, el payload irá súper ligero
      });

      const data = await response.json();

      if (data.success) {
        alert('¡Perfil actualizado con éxito!');
        setPhotoChanged(false); // Reseteamos el estado para futuras actualizaciones

        // Actualizamos localStorage
        const updatedUser = { ...authUser, username: username, email: email, address: address };
        if (photoChanged) updatedUser.photo = photo;
        localStorage.setItem('authUser', JSON.stringify(updatedUser));

      } else {
        alert('Aviso: ' + data.message);
      }
    } catch (error) {
      console.error('Error del fetch:', error);
      alert('Hubo un error de conexión');
    }
  };

  // Función para cambiar contraseña
  const handleChangePassword = async (e) => {
    e.preventDefault();
    
    if (newPassword !== confirmPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }
    
    if (newPassword.length < 6) {
      alert('La nueva contraseña debe tener al menos 6 caracteres');
      return;
    }

    const authUser = JSON.parse(localStorage.getItem('authUser'));

    const payload = {
      currentPassword: currentPassword,
      newPassword: newPassword,
    };

    try {
      const response = await fetch(`http://localhost:3000/profile/change-password/${encodeURIComponent(authUser.username)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (data.success) {
        alert('¡Contraseña actualizada con éxito!');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        alert('Aviso: ' + data.message);
      }
    } catch (error) {
      console.error('Error del fetch:', error);
      alert('Hubo un error de conexión');
    }
  };



  const currentSection = {
    '/profile/pedidos-pendientes': 'pending',
    '/profile/historial-compras': 'history',
    '/profile/wishlist': 'wishlist',
  }[location.pathname] || 'profile';

  const fetchHistorial = async (username) => {
    try {
      const response = await fetch(`http://localhost:3000/pedidos/historial/${encodeURIComponent(username)}`);
      const data = await response.json();
      if (data.success) {
        setHistorialPedidos(data.pedidos || []);
      } else {
        setHistorialPedidos([]);
      }
    } catch (error) {
      console.error('Error al cargar historial:', error);
      setHistorialPedidos([]);
    }
  };

  const fetchPendingOrders = async (username) => {
    try {
      const response = await fetch(`http://localhost:3000/pedidos/pendientes/${encodeURIComponent(username)}`);
      const data = await response.json();
      if (data.success) {
        setPendingOrders(data.pedidos || []);
      } else {
        setPendingOrders([]);
      }
    } catch (error) {
      console.error('Error al cargar pedidos pendientes:', error);
      setPendingOrders([]);
    }
  };

  const fetchWishlist = async (username) => {
    try {
      const response = await fetch(`http://localhost:3000/wishlist/${encodeURIComponent(username)}`);
      const data = await response.json();
      if (data.success) {
        setWishlistItems(data.items || []);
      } else {
        setWishlistItems([]);
      }
    } catch (error) {
      console.error('Error al cargar wishlist:', error);
      setWishlistItems([]);
    }
  };

  const handleRemoveWishlistItem = async (productId) => {
    const authUser = JSON.parse(localStorage.getItem('authUser'));
    try {
      const response = await fetch(`http://localhost:3000/wishlist/${encodeURIComponent(authUser.username)}/${encodeURIComponent(productId)}`, {
        method: 'DELETE',
      });
      const data = await response.json();
      if (data.success) {
        setWishlistItems((prev) => prev.filter((item) => item.productId !== productId));
      } else {
        alert(data.message || 'No se pudo eliminar el item de wishlist');
      }
    } catch (error) {
      console.error('Error al eliminar wishlist:', error);
      alert('Error al eliminar el item de wishlist');
    }
  };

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
          fetchWishlist(authUser.username);
          fetchPendingOrders(authUser.username);
          fetchHistorial(authUser.username);
          setLoading(false);
        })
        .catch((error) => {
          console.error('Error al realizar la solicitud:', error);
          setUsername(authUser.username || '');
          setEmail(authUser.email || '');
          setPhoto(authUser.photo || '');
          setAddress(authUser.address || '');
          setWishlistItems([]);
          setPendingOrders([]);
          setHistorialPedidos([]);
          setLoading(false);
        });
    } else {
      alert('Debes iniciar sesion para acceder a tu perfil.');
      window.location.href = '/login';
    }
  }, [location.pathname]);

  const renderMainContent = () => {
    if (currentSection === 'pending') {
      return (
        <div className="inner-card activity-card">
          <div className="activity-header">
            <div>
              <p className="activity-kicker">Seguimiento activo</p>
              <h3>Pedidos Pendientes</h3>
            </div>
            <span className="activity-badge">{pendingOrders.length} abiertos</span>
          </div>

          <div className="activity-stack">
            {pendingOrders.length === 0 ? (
              <p>No tienes pedidos pendientes.</p>
            ) : (
              pendingOrders.map((order) => {
                const resumen = order.detalles
                  ? order.detalles.map((d) => `${d.nameproduct} x${d.qty}`).join(', ')
                  : '';
                const fecha = new Date(order.fecha).toLocaleDateString('es-MX', {
                  day: '2-digit', month: 'short', year: 'numeric',
                });
                return (
                  <article key={order.pedido_id} className="activity-item order-item">
                    <div className="activity-item-top">
                      <div>
                        <span className="item-label">Pedido</span>
                        <h4>{order.pedido_id}</h4>
                      </div>
                      <span className="status-pill pending">{order.status}</span>
                    </div>
                    <p>{resumen}</p>
                    <div className="activity-meta">
                      <span>{fecha}</span>
                      <strong>${Number(order.total).toLocaleString('es-MX')}</strong>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      );
    }

    if (currentSection === 'history') {
      return (
        <div className="inner-card activity-card">
          <div className="activity-header">
            <div>
              <p className="activity-kicker">Resumen</p>
              <h3>Historial de Compras</h3>
            </div>
            <span className="activity-badge">{historialPedidos.length} compras</span>
          </div>

          <div className="history-table">
            {historialPedidos.length === 0 ? (
              <p>No tienes compras registradas.</p>
            ) : (
              historialPedidos.map((pedido) => {
                const productos = pedido.detalles
                  ? pedido.detalles.map((d) => `${d.nameproduct} x${d.qty}`).join(', ')
                  : '';
                const fecha = new Date(pedido.fecha).toLocaleDateString('es-MX', {
                  day: '2-digit', month: 'short', year: 'numeric',
                });
                const esEntregado = pedido.status === 'Entregado';
                return (
                  <article key={pedido.pedido_id} className="history-row">
                    <div>
                      <span className="item-label">{fecha} · {pedido.pedido_id}</span>
                      <h4>{productos}</h4>
                    </div>
                    <div className="history-side">
                      <strong>${Number(pedido.total).toLocaleString('es-MX')}</strong>
                      <span className={`status-pill ${esEntregado ? 'delivered' : 'pending'}`}>
                        {pedido.status}
                      </span>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      );
    }

    if (currentSection === 'wishlist') {
      return (
        <div className="inner-card activity-card">
          <div className="activity-header">
            <div>
              <p className="activity-kicker">Favoritos</p>
              <h3>Wishlist</h3>
            </div>
            <span className="activity-badge">{wishlistItems.length} guardados</span>
          </div>

          <div className="wishlist-grid">
            {wishlistItems.length === 0 ? (
              <p>No tienes productos en tu wishlist.</p>
            ) : (
              wishlistItems.map((item) => (
                <article key={item._id} className="wishlist-card">
                  <span className="wishlist-category">{item.category}</span>
                  <h4>{item.nameproduct}</h4>
                  <p>{item.photo_product ? 'Añadido a favoritos' : 'Producto guardado'}</p>
                  <div className="wishlist-footer">
                    <strong>${Number(item.price).toLocaleString('es-MX')}</strong>
                    <button
                      type="button"
                      className="wishlist-action"
                      onClick={() => handleRemoveWishlistItem(item.productId)}
                    >
                      Eliminar
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="inner-card">
        <h3>MIS DATOS</h3>
        <form className="profile-form-compact" onSubmit={handleUpdate}>
          <label>USUARIO</label>
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />

          <label>EMAIL</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />

          <label>DIRECCIÓN ENVÍO</label>
          <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} />

          <button type="submit" className="btn-blue-solid">
            ACTUALIZAR DATOS
          </button>
        </form>

        <hr style={{ margin: '20px 0', borderColor: '#ccc' }} />

        <h3>CAMBIAR CONTRASEÑA</h3>
        <form className="profile-form-compact" onSubmit={handleChangePassword}>
          <label>CONTRASEÑA ACTUAL</label>
          <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} required />

          <label>NUEVA CONTRASEÑA</label>
          <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />

          <label>CONFIRMAR CONTRASEÑA</label>
          <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />

          <button type="submit" className="btn-blue-solid">
            CAMBIAR CONTRASEÑA
          </button>
        </form>
      </div>
    );


  };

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
            <input
              type="file"
              id="change-photo"
              hidden
              accept="image/*"
              onChange={handlePhotoChange}
            />
          </div>
          {loading ? <p>Cargando datos...</p> : <h2>{username || 'Usuario'}</h2>}

          <div className="mini-stats">
            <div className="m-stat">
              <span>PEDIDOS</span>
              <strong>{historialPedidos.length}</strong>
            </div>
            <div className="m-stat">
              <span>PENDIENTES</span>
              <strong>{pendingOrders.length}</strong>
            </div>
            <div className="m-stat">
              <span>GUARDADOS</span>
              <strong>{wishlistItems.length}</strong>
            </div>
          </div>

          <button className="btn-logout-simple" onClick={() => { localStorage.removeItem('authUser'); window.location.href = '/login'; }}>
            Cerrar Sesion
          </button>
        </aside>

        <section className="col-form">
          {renderMainContent()}
        </section>

        <aside className="col-shop">
          <h3>ACTIVIDAD</h3>

          <Link to="/profile/pedidos-pendientes" className={`shop-btn ${currentSection === 'pending' ? 'active' : ''}`}>
            <i className="bi bi-box-seam"></i>
            <span>Pedidos Pendientes</span>
            <i className="bi bi-chevron-right arrow"></i>
          </Link>

          <Link to="/profile/historial-compras" className={`shop-btn ${currentSection === 'history' ? 'active' : ''}`}>
            <i className="bi bi-clock-history"></i>
            <span>Historial de Compras</span>
            <i className="bi bi-chevron-right arrow"></i>
          </Link>

          <Link to="/profile/wishlist" className={`shop-btn ${currentSection === 'wishlist' ? 'active' : ''}`}>
            <i className="bi bi-heart"></i>
            <span>Wishlist</span>
            <i className="bi bi-chevron-right arrow"></i>
          </Link>

          <Link to="/profile" className={`shop-btn ${currentSection === 'profile' ? 'active' : ''}`}>
            <i className="bi bi-person-vcard"></i>
            <span>Mis Datos</span>
            <i className="bi bi-chevron-right arrow"></i>
          </Link>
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
