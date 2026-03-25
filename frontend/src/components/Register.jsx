import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import '../css/estiloRegistro.css'; 

function Register() {
  const [formData, setFormData] = useState({
    fullname: '', username: '', email: '', password: '',
    gen: '', birthdate: '', country: '', nationality: '', shipping_address: ''
  });
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!photo) {
      setPhotoPreview('');
      return undefined;
    }

    const previewUrl = URL.createObjectURL(photo);
    setPhotoPreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [photo]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    setPhoto(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const fileToBase64 = (file) => new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

    let photoBase64 = '';
    if (photo) {
      photoBase64 = await fileToBase64(photo);
    }

    const payload = {
      usu_nameuser: formData.username,
      usu_mail: formData.email,
      usu_pass: formData.password,
      usu_fullname: formData.fullname,
      usu_gen: formData.gen,
      usu_birthdate: formData.birthdate,
      usu_country: formData.country,
      usu_nationality: formData.nationality,
      usu_shipping_address: formData.shipping_address,
      usu_photo: photoBase64 || null,
    };

    try {
      const res = await axios.post('http://localhost:3000/registro', payload);
      if (res.data.success) {
        setMessage('¡Registro exitoso! Redirigiendo...');
        setTimeout(() => navigate('/login'), 2000);
      } else {
        setMessage(res.data.message);
      }
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error al registrar');
    }
  };

  return (
    <div className="register-page">
      <div className="register-box">
        <form id="registerForm" onSubmit={handleSubmit}>
          <h2>Registro</h2>

          <div className="photo-upload">
            <div className="photo-preview" onClick={() => document.getElementById('photo').click()}>
              {photoPreview ? (
                <img src={photoPreview} alt="Vista previa de la foto de perfil" />
              ) : (
                <div className="photo-placeholder" id="photoPlaceholder">
                  Clic para agregar foto
                </div>
              )}
            </div>
            <input type="file" id="photo" name="photo" accept="image/*" onChange={handlePhotoChange} style={{ display: 'none' }} />
            <label htmlFor="photo">{photo ? 'Cambiar foto' : 'Seleccionar foto'}</label>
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

          <div className="input-box select-box">
            <span className="select-title">Genero</span>
            <select id="gen" name="gen" onChange={handleChange} required defaultValue="">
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

          {message && <div style={{ marginTop: '10px', color: 'white' }}>{message}</div>}

          <div className="login-link">
            <p><Link to="/login">¿Ya tienes cuenta? Inicia sesión</Link></p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Register;