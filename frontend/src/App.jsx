import { Navigate, Routes, Route } from 'react-router-dom';
import Home from './components/Home'; 
import Login from './components/Login';
import Register from './components/Register';
import Store from './components/Store';
import Contact from './components/Contact';
import Cart from './components/Cart';
import Profile from './components/Profile';
import Admin from './components/Admin';

function ProtectedCartRoute() {
  const authUser = localStorage.getItem('authUser');
  return authUser ? <Cart /> : <Navigate to="/login" replace />;
}

function ProtectedAdminRoute() {
  const authUser = JSON.parse(localStorage.getItem('authUser'));
  return authUser?.role === 'admin' ? <Admin /> : <Navigate to="/" replace />;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/store" element={<Store />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/cart" element={<ProtectedCartRoute />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/profile/pedidos-pendientes" element={<Profile />} />
      <Route path="/profile/historial-compras" element={<Profile />} />
      <Route path="/profile/wishlist" element={<Profile />} />
      <Route path="/admin" element={<ProtectedAdminRoute />} />
    </Routes>
  );
}

export default App;