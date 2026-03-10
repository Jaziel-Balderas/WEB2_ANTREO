import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom'; // useNavigate sirve para redireccionar
import '../css/loginstyle.css'; 

function Login() {
  const [userInput, setUserInput] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate(); // Hook para mandarlo a la Home tras loguearse

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3000/login', {
        user_input: userInput,
        password: password
      });
      
      setMessage("¡Bienvenido!");
      // Si el login es exitoso, lo mandamos a la Home después de 1 segundo
      setTimeout(() => navigate('/'), 1000); 

    } catch (err) {
      setMessage(err.response?.data?.message || "Usuario o contraseña incorrectos");
    }
  };

  return (
    <div className="login-box">
      <form onSubmit={handleLogin}>
        <h2>Iniciar Sesión</h2>
        
        <div className="input-box">
          <input 
            type="text" 
            value={userInput} 
            onChange={(e) => setUserInput(e.target.value)} 
            required 
          />
          <label>Usuario o Correo</label>
        </div>

        <div className="input-box">
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
          <label>Contraseña</label>
        </div>

        <button type="submit" className="btn-login">Ingresar</button>

        {message && <p className="mensaje-login">{message}</p>}

        <div className="register-link">
          <p>
            ¿No tienes cuenta? <Link to="/register">Regístrate aquí</Link>
          </p>
        </div>
        
        <div className="back-home">
          <Link to="/">Volver al inicio</Link>
        </div>
      </form>
    </div>
  );
}

export default Login;