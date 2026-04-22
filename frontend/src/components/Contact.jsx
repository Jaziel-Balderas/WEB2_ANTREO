import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../css/contactStyle.css';

function Contact() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const showMenu = () => setIsMenuOpen(true);
  const hideMenu = () => setIsMenuOpen(false);
  const isLoggedIn = () => !!localStorage.getItem('authUser');

  return (
    <div className="contact-page">
      <section className="subContact-header">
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

        <h1>¡Contactanos!</h1>
      </section>

      <section className="location">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d23983.456724550753!2d-7.737632739758778!3d41.288582413979206!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd3b4bc6d92cf479%3A0xa2c7dba3f07034dc!2sTorneiros%2C%20Vila%20Real%2C%20Portugal!5e0!3m2!1ses-419!2smx!4v1756509170347!5m2!1ses-419!2smx"
          width="600"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>

      <section className="contact-us">
        <div className="row">
          <div className="contact-col">
            <div>
              <i className="bi bi-house-door-fill"></i>
              <div>
                <h5>Blv Diaz, 135A,</h5>
                <p>San Nicolas de los Garza, NL, Mexico</p>
              </div>
            </div>

            <div>
              <i className="bi bi-envelope-fill"></i>
              <h5>info@lacasaca.com</h5>
            </div>
          </div>

          <div className="contact-col">
            <form>
              <input type="text" placeholder="Ingrese su nombre!" required />
              <input type="email" placeholder="Ingrese su email!" required />
              <input type="text" placeholder="Ingresa la prenda o accesorio que buscas" required />
              <textarea rows="8" placeholder="Mensaje" required></textarea>
              <button type="submit" className="btnContact">Envia mensaje</button>
            </form>
          </div>
        </div>
      </section>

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

export default Contact;
