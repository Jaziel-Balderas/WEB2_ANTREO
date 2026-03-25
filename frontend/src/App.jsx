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
      <Route path="/admin" element={<Admin />} />
    </Routes>
  );
}

export default App;