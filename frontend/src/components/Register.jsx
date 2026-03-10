import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../css/estiloRegistro.css'; // Verifica que la ruta a tu CSS sea correcta

function Register() {
  const [formData, setFormData] = useState({
    fullname: '', username: '', email: '', password: '',
    gen: '', birthdate: '', country: '', nationality: '', shipping_address: ''
  });
  const [photo, setPhoto] = useState(null);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    setPhoto(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('photo', photo);
    Object.keys(formData).forEach(key => data.append(key, formData[key]));

    try {
      const res = await axios.post('http://localhost:3000/register', data);
      setMessage("¡Registro exitoso! Redirigiendo...");
      setTimeout(() => window.location.href = '/', 2000); 
    } catch (err) {
      setMessage(err.response?.data?.message || "Error al registrar");
    }
  };

  return (
    <div className="register-box">
      <form id="registerForm" onSubmit={handleSubmit}>
        <h2>Registro</h2>

        <div className="photo-upload">
          <div className="photo-preview" onClick={() => document.getElementById('photo').click()}>
            <div className="photo-placeholder" id="photoPlaceholder">
              {photo ? photo.name : "Clic para agregar foto"}
            </div>
          </div>
          <input type="file" id="photo" name="photo" accept="image/*" onChange={handlePhotoChange} style={{display: 'none'}} />
          <label htmlFor="photo">Seleccionar foto</label>
        </div>

        <div className="input-box">
          <input type="text" name="fullname" onChange={handleChange} required />
          <label htmlFor="fullname">Nombre Completo</label>
        </div>

        <div className="input-box">
          <input type="text" name="username" onChange={handleChange} required />
          <label htmlFor="username">Nombre de Usuario</label>
        </div>

        <div className="input-box">
          <input type="email" name="email" onChange={handleChange} required />
          <label htmlFor="email">Correo Electrónico</label>
        </div>

        <div className="input-box">
          <input type="password" name="password" onChange={handleChange} required />
          <label htmlFor="password">Contraseña</label>
        </div>

        <div className="input-box">
          <select name="gen" onChange={handleChange} required defaultValue="">
            <option value="" disabled>Selecciona un género</option>
            <option value="hombre">Hombre</option>
            <option value="mujer">Mujer</option>
            <option value="otro">Otro</option>
          </select>
        </div>

        <div className="input-box">
          <input type="date" name="birthdate" onChange={handleChange} required />
          <label htmlFor="birthdate">Fecha de Nacimiento</label>
        </div>

        <div className="input-box">
          <input type="text" name="country" onChange={handleChange} required />
          <label htmlFor="country">País de Residencia</label>
        </div>

        <div className="input-box">
          <input type="text" name="nationality" onChange={handleChange} required />
          <label htmlFor="nationality">Nacionalidad</label>
        </div>

        <div className="input-box">
          <input type="text" name="shipping_address" onChange={handleChange} required />
          <label htmlFor="shipping_address">Dirección de Envío</label>
        </div>

        <button type="submit" id="registerBtn">Crear Cuenta</button>

        {message && <div style={{marginTop: '10px', color: 'white'}}>{message}</div>}

        <div className="login-link">
          <p><Link to="/">¿Ya tienes cuenta? Inicia sesión</Link></p>
        </div>
      </form>
    </div>
  );
}

export default Register;