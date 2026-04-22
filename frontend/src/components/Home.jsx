import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../css/homeStyle.css';

function Home() {
    // Estado para controlar el menú lateral en móviles
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();

    const showMenu = () => setIsMenuOpen(true);
    const hideMenu = () => setIsMenuOpen(false);
    const isLoggedIn = () => !!localStorage.getItem('authUser');

    const handleBuyClick = (e) => {
        if (!isLoggedIn()) {
            e.preventDefault();
            alert('Debes iniciar sesion antes de comprar.');
            navigate('/login');
        }
    };

    const handleCartAccess = (e) => {
        if (!isLoggedIn()) {
            e.preventDefault();
            alert('Debes iniciar sesion para acceder al carrito.');
            navigate('/login');
        }
    };

    return (
        <div className="home-container">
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
                                <Link to="/cart" onClick={handleCartAccess}>
                                    <i className="fa-solid fa-cart-shopping"></i>
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <i className="bi bi-list" onClick={showMenu}></i>
                </nav>

                <div className="text-box">
                    <h1>LA CASACA</h1>
                    <p>
                        ¡Bienvenido a la colección más completa de jerseys, tenis y más de fútbol!
                        Aquí encontrarás todo. ¡Empieza a explorar!
                    </p>
                </div>
            </section>

            <section className="course">
                <div className="container">
                    <input type="radio" name="slider" id="slide-1-trigger" className="trigger" defaultChecked />
                    <label className="btn" htmlFor="slide-1-trigger"></label>
                    <input type="radio" name="slider" id="slide-2-trigger" className="trigger" />
                    <label className="btn" htmlFor="slide-2-trigger"></label>
                    <input type="radio" name="slider" id="slide-3-trigger" className="trigger" />
                    <label className="btn" htmlFor="slide-3-trigger"></label>
                    <input type="radio" name="slider" id="slide-4-trigger" className="trigger" />
                    <label className="btn" htmlFor="slide-4-trigger"></label>

                    <div className="slide-wrapper">
                        <div id="slide-role">
                            <div className="slide slide-1">
                                <div className="slide-text">
                                    <h2>NUEVA TEMPORADA</h2>
                                    <p>Las casacas oficiales de los mejores clubes del mundo.</p>
                                </div>
                            </div>
                            <div className="slide slide-2">
                                <div className="slide-text">
                                    <h2>EDICIONES LIMITADAS</h2>
                                    <p>Joyas retro y ediciones especiales para coleccionistas.</p>
                                </div>
                            </div>
                            <div className="slide slide-3">
                                <div className="slide-text">
                                    <h2>EQUIPAMIENTO ÉLITE</h2>
                                    <p>Tenis y accesorios para dominar la cancha.</p>
                                </div>
                            </div>
                            <div className="slide slide-4">
                                <div className="slide-text">
                                    <h2>RUMBO AL 2026</h2>
                                    <p>Prepárate para la máxima cita del fútbol mundial.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- OFERTAS --- */}
            <section className="ofertas">
                <h1>PRODUCTOS EN OFERTA</h1>
                <div className="row-ofertas">
                    <div className="oferta-col">
                        <img src="/images/Barca2425.png" alt="Oferta 1" />
                        <div className="info-oferta">
                            <h3>Jersey Barcelona Local 24/25</h3>
                            <p><span className="precio-antes">$999</span> <b>$699</b></p>
                            <Link to="/store" className="btn-comprar" onClick={handleBuyClick}>COMPRAR</Link>
                        </div>
                    </div>
                    <div className="oferta-col">
                        <img src="/images/prospeed.jpg" alt="Oferta 2" />
                        <div className="info-oferta">
                            <h3>Tenis Pro Speed</h3>
                            <p><span className="precio-antes">$1,200</span> <b>$850</b></p>
                            <Link to="/store" className="btn-comprar" onClick={handleBuyClick}>COMPRAR</Link>
                        </div>
                    </div>
                    <div className="oferta-col">
                        <img src="/images/brasilbalon.jpg" alt="Oferta 3" />
                        <div className="info-oferta">
                            <h3>Balón Oficial</h3>
                            <p><span className="precio-antes">$500</span> <b>$350</b></p>
                            <Link to="/store" className="btn-comprar" onClick={handleBuyClick}>COMPRAR</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- MARCAS (Parte 4) --- */}
            <section className="ParteCuatro">
                <h1>CALIDAD DE ÉLITE</h1>
                <div className="grid-portafolio">
                    <div className="ParteCuatro-col">
                        <img src="https://th.bing.com/th/id/R.128c37fc697d159352f3384d37db5c2b?rik=Xh8yfS2WCnAAZw&riu=http%3a%2f%2fs3.gomedia.us%2fwp-content%2fuploads%2f2015%2f05%2fNike_Swoosh_Logo_Black_original.jpg&ehk=lPeIckUNNqvjIswwVlaOjPyqaBMZEdWy9nUfq14B%2bnE%3d&risl=1&pid=ImgRaw&r=0" alt="Nike" />
                        <div className="layer4">
                            <h3>Nike</h3>
                        </div>
                    </div>

                    <div className="ParteCuatro-col">
                        <img src="https://tse2.mm.bing.net/th/id/OIP.SoNAtCIpnQu3vU08sVOYzwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3" alt="Puma" />
                        <div className="layer4">
                            <h3>Puma</h3>
                        </div>
                    </div>

                    <div className="ParteCuatro-col">
                        <img src="https://static.vecteezy.com/system/resources/previews/019/136/423/large_2x/adidas-logo-adidas-icon-free-free-vector.jpg" alt="Adidas" />
                        <div className="layer4">
                            <h3>Adidas</h3>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- FOOTER --- */}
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

export default Home;