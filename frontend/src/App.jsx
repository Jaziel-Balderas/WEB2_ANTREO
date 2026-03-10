import { Routes, Route } from 'react-router-dom';
import Home from './components/Home'; 
import Login from './components/Login';    // Tu sign-In.html convertido
import Register from './components/Register'; // Tu register.html convertido

function App() {
  return (
    <Routes>
      {/* La ruta "/" ahora es tu página principal (Home) */}
      <Route path="/" element={<Home />} />
      
      {/* Creamos rutas específicas para las otras ventanas */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* Aquí irás agregando Store, Contact, etc. */}
    </Routes>
  );
}

export default App;