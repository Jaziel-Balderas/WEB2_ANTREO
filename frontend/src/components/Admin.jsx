import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../css/admin_style.css';

const tabs = [
  { id: 'subir', label: 'PUBLICAR' },
  { id: 'pedidos', label: 'ESTATUS PEDIDOS' },
  { id: 'inventario', label: 'INVENTARIO' },
  { id: 'reportes', label: 'REPORTES' },
];

function Admin() {
  const [activeTab, setActiveTab] = useState('subir');
  const [previewImage, setPreviewImage] = useState('');
  const [reportType, setReportType] = useState('');
  const [photo, setPhoto] = useState(null);
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState('');
  const [selectedProductId, setSelectedProductId] = useState('');
  const [selectedStock, setSelectedStock] = useState(0);
  const [addStock, setAddStock] = useState('');
  const [formData, setFormData] = useState({
    nameproduct: '', category: '', price: '', stock: '',
    description: '', photo_product: ''
  });

  const loadProducts = async () => {
    try {
      const res = await axios.get('http://localhost:3000/products');
      if (res.data.success) {
        setProducts(res.data.products || []);
      }
    } catch (err) {
      console.error('No se pudieron obtener productos:', err.message);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadProducts();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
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
      nameproduct: formData.nameproduct,
      category: formData.category,
      price: formData.price,
      stock: formData.stock,
      description: formData.description,
      photo_product: photoBase64 || null,
    };

    try {
      const res = await axios.post('http://localhost:3000/products', payload);
      if (res.data.success) {
        setMessage('¡Producto registrado!');
        setFormData({
          nameproduct: '', category: '', price: '', stock: '',
          description: '', photo_product: ''
        });
        setPhoto(null);
        setPreviewImage('');
        loadProducts();
      } else {
        setMessage(res.data.message);
      }
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error al registrar');
    }
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      setPhoto(null);
      setPreviewImage('');
      return;
    }

    setPhoto(file);

    const reader = new FileReader();
    reader.onload = () => setPreviewImage(String(reader.result));
    reader.readAsDataURL(file);
  };

  const handleDeleteProduct = async (productId) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      try {
        const res = await axios.delete(`http://localhost:3000/products/${productId}`);
        if (res.data.success) {
          setMessage('¡Producto eliminado correctamente!');
          loadProducts();
          if (selectedProductId === productId) {
            setSelectedProductId('');
            setSelectedStock(0);
            setAddStock('');
          }
        } else {
          setMessage(res.data.message || 'Error al eliminar el producto');
        }
      } catch (err) {
        setMessage(err.response?.data?.message || 'Error al eliminar el producto');
      }
    }
  };

  const handleInventoryChange = (e) => {
    const value = e.target.value;
    const product = products.find((prod) => prod._id === value);
    if (product) {
      setSelectedProductId(product._id);
      setSelectedStock(product.stock);
      setAddStock('');
    } else {
      setSelectedProductId('');
      setSelectedStock(0);
      setAddStock('');
    }
  };

  const handleAddStockChange = (e) => {
    setAddStock(e.target.value);
  };

  const handleUpdateInventory = async () => {
    if (!selectedProductId) {
      setMessage('Selecciona un producto primero.');
      return;
    }

    const quantity = Number(addStock);
    if (!Number.isInteger(quantity) || quantity === 0) {
      setMessage('Ingresa una cantidad válida diferente de 0.');
      return;
    }

    try {
      const res = await axios.put(`http://localhost:3000/products/${selectedProductId}/stock`, {
        addStock: quantity,
      });

      if (res.data.success) {
        setMessage(`Inventario actualizado a ${res.data.stock}.`);
        setSelectedStock(res.data.stock);
        setAddStock('');
        loadProducts();
      } else {
        setMessage(res.data.message || 'Error al actualizar inventario');
      }
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error al actualizar inventario');
    }
  };

  const handleReportPreview = () => {
    if (!reportType) {
      window.alert('Por favor, selecciona un reporte primero.');
      return;
    }

    window.alert(`Reporte seleccionado: ${reportType}`);
  };

  return (
    <>
      <nav className="nav-simple">
        <span className="logo">LA CASACA / ADMIN</span>
        <div className="tabs-menu">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <Link to="/profile" className="logout-link">
          SALIR
        </Link>
      </nav>

      <main className="content">
        <div className="admin-wrapper">
          <div className={`tab-content ${activeTab === 'subir' ? 'active' : ''}`}>
            <form className="admin-grid" onSubmit={handleSubmit}>
              <div className="column-data">
                <h1>NUEVO PRODUCTO</h1>
                <label>NOMBRE DEL JERSEY</label>
                <input type="text" name="nameproduct" placeholder="Ej. Argentina Local 2026" value={formData.nameproduct} onChange={handleChange} />
                <div className="row">
                  <div>
                    <label>CATEGORIA</label>
                    <select name="category" value={formData.category} onChange={handleChange}>
                      <option value="">Selecciona una categoría</option>
                      <option value="Jerseys">Jerseys</option>
                      <option value="Calzado">Calzado</option>
                      <option value="Accesorios">Accesorios</option>
                    </select>
                  </div>
                  <div>
                    <label>PRECIO ($)</label>
                    <input type="number" name="price" placeholder="1299" value={formData.price} onChange={handleChange} />
                  </div>
                  <div>
                    <label>STOCK INICIAL</label>
                    <input type="number" name="stock" placeholder="Ej. 20" min="0" value={formData.stock} onChange={handleChange} />
                  </div>
                </div>
                <label>DESCRIPCION</label>
                <textarea name="description" rows="4" value={formData.description} onChange={handleChange}></textarea>

                {message && <p className="file-help">{message}</p>}

                <button type="submit" className="btn-black">
                  SUBIR PRODUCTO
                </button>
              </div>
              <div className="column-image">
                <label>VISTA PREVIA</label>
                <div className="image-preview-container" id="imagePreview">
                  {!previewImage && <span className="placeholder-text">SIN IMAGEN</span>}
                  {previewImage && <img src={previewImage} alt="Preview" className="preview-img" style={{ display: 'block' }} />}
                </div>
                <input type="file" id="fileInput" className="file-input" accept="image/*" onChange={handleImageChange} />
              </div>
            </form>
            <div className="manage-products-section" style={{ marginTop: '60px' }}>
              <h1>PRODUCTOS EN TIENDA</h1>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Imagen</th>
                    <th>Producto</th>
                    <th>Stock</th>
                    <th>Categoria</th>
                    <th>Precio</th>
                    <th>Accion</th>
                  </tr>
                </thead>
                <tbody>
                  {products.length === 0 && (
                    <tr>
                      <td colSpan="6">No hay productos registrados.</td>
                    </tr>
                  )}

                  {products.map((product, index) => (
                    <tr key={product._id || index}>
                      <td>#{index + 1}</td>
                      <td>
                        {product.photo_product ? (
                          <img
                            src={product.photo_product}
                            alt={product.nameproduct}
                            style={{ width: '200px', height: '150px', objectFit: 'cover', borderRadius: '15px' }}
                          />
                        ) : (
                          <span>Sin foto</span>
                        )}
                      </td>
                      <td>{product.nameproduct}</td>
                      <td>{product.stock}</td>
                      <td>{product.category}</td>
                      <td>${Number(product.price).toLocaleString('es-MX')}</td>
                      <td>
                        <button type="button" className="delete-btn" title="Eliminar Producto" onClick={() => handleDeleteProduct(product._id)}>
                          ELIMINAR
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className={`tab-content ${activeTab === 'pedidos' ? 'active' : ''}`}>
            <h1>GESTION DE PEDIDOS</h1>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID Pedido</th>
                  <th>Cliente</th>
                  <th>Producto</th>
                  <th>Estatus Actual</th>
                  <th>Accion</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td data-label="ID Pedido">#1024</td>
                  <td data-label="Cliente">Juan Perez</td>
                  <td data-label="Producto">Jersey Mexico L</td>
                  <td data-label="Estatus">
                    <select className="status-select">
                      <option>Procesado</option>
                      <option>Empaquetando</option>
                      <option>Enviandose</option>
                      <option>Entregado</option>
                    </select>
                  </td>
                  <td data-label="Accion">
                    <button type="button" className="btn-black btn-small">
                      ACTUALIZAR
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className={`tab-content ${activeTab === 'inventario' ? 'active' : ''}`}>
            <h1>ENTRADA DE MATERIAL</h1>
            <div className="inventory-grid">
              <div className="inv-card">
                <label>SELECCIONAR PRODUCTO</label>
                <select
                  id="prod-select"
                  value={selectedProductId}
                  onChange={handleInventoryChange}
                >
                  <option value="" disabled>-- Selecciona un producto --</option>
                  {products.map((product) => (
                    <option key={product._id} value={product._id}>
                      {product.nameproduct}
                    </option>
                  ))}
                </select>

                <div className="row">
                  <div>
                    <label>STOCK ACTUAL</label>
                    <input
                      type="number"
                      id="current-stock"
                      value={selectedStock}
                      readOnly
                      style={{ background: '#e9e9e9', cursor: 'not-allowed' }}
                    />
                  </div>
                  <div>
                    <label>CANTIDAD A AÑADIR</label>
                    <input
                      type="number"
                      id="add-stock"
                      placeholder="+0"
                      value={addStock}
                      onChange={handleAddStockChange}
                    />
                  </div>
                </div>

                <button type="button" className="btn-black" onClick={handleUpdateInventory}>
                  ACTUALIZAR INVENTARIO
                </button>
                <p className="file-help" style={{ marginTop: '15px' }}>
                  El nuevo total sera calculado automaticamente al guardar.
                </p>
              </div>
            </div>
          </div>

          <div className={`tab-content ${activeTab === 'reportes' ? 'active' : ''}`}>
            <div className="report-container">
              <h1>CENTRO DE REPORTES Y AUDITORIA</h1>
              <p>Selecciona el tipo de informe que deseas generar para visualizacion e impresion.</p>

              <div className="print-box">
                <div className="report-selector">
                  <label>TIPO DE REPORTE</label>
                  <select id="reporteSelect" value={reportType} onChange={(e) => setReportType(e.target.value)}>
                    <option value="" disabled>
                      -- Selecciona una opcion --
                    </option>
                    <option value="ventas_mensual">1. Reporte de Ventas Mensual</option>
                    <option value="top_vendidos">2. Productos Mas Vendidos (Top 5)</option>
                    <option value="auditoria_fisica">3. Inventario para Auditoria (Fisico vs Sistema)</option>
                    <option value="bajo_stock">4. Alerta de Bajo Stock (Critico)</option>
                  </select>
                </div>

                <div className="report-actions">
                  <button type="button" onClick={handleReportPreview} className="btn-black">
                    VER VISTA PREVIA / IMPRIMIR
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default Admin;
