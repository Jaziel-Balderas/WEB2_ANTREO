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
  const [reportData, setReportData] = useState([]);
  const [reportLoading, setReportLoading] = useState(false);
  const [reportGenerated, setReportGenerated] = useState(false);
  const [photo, setPhoto] = useState(null);
  const [products, setProducts] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [pedidoStatuses, setPedidoStatuses] = useState({});
  const [pedidosMsg, setPedidosMsg] = useState({});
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

  const loadPedidos = async () => {
    try {
      const res = await axios.get('http://localhost:3000/admin/pedidos');
      if (res.data.success) {
        const lista = res.data.pedidos || [];
        setPedidos(lista);
        const statuses = {};
        lista.forEach((p) => { statuses[p.pedido_id] = p.status; });
        setPedidoStatuses(statuses);
      }
    } catch (err) {
      console.error('No se pudieron obtener pedidos:', err.message);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadProducts();
    loadPedidos();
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

  const handlePedidoStatusChange = (pedido_id, value) => {
    setPedidoStatuses((prev) => ({ ...prev, [pedido_id]: value }));
  };

  const handleUpdatePedidoStatus = async (pedido_id) => {
    const status = pedidoStatuses[pedido_id];
    try {
      const res = await axios.put(`http://localhost:3000/admin/pedidos/${pedido_id}/status`, { status });
      setPedidosMsg((prev) => ({
        ...prev,
        [pedido_id]: { text: res.data.message, ok: res.data.success }
      }));
      setTimeout(() => setPedidosMsg((prev) => { const n = { ...prev }; delete n[pedido_id]; return n; }), 3000);
    } catch (err) {
      setPedidosMsg((prev) => ({ ...prev, [pedido_id]: { text: 'Error al actualizar', ok: false } }));
    }
  };

  const handleReportTypeChange = (e) => {
    setReportType(e.target.value);
    setReportData([]);
    setReportGenerated(false);
  };

  const handleReportPreview = async () => {
    if (!reportType) {
      window.alert('Por favor, selecciona un reporte primero.');
      return;
    }

    const endpoints = {
      ventas_mensual: '/reportes/ventas-mensual',
      top_vendidos: '/reportes/top-vendidos',
      auditoria_fisica: '/reportes/auditoria-inventario',
      bajo_stock: '/reportes/bajo-stock',
    };

    setReportLoading(true);
    setReportData([]);
    setReportGenerated(false);

    try {
      const res = await axios.get(`http://localhost:3000${endpoints[reportType]}`);
      if (res.data.success) {
        setReportData(res.data.data);
        setReportGenerated(true);
      }
    } catch (err) {
      console.error('Error al obtener reporte:', err);
    } finally {
      setReportLoading(false);
    }
  };

  const renderReport = () => {
    if (!reportGenerated) return null;
    if (reportData.length === 0) return <p style={{ textAlign: 'center', marginTop: '20px' }}>No hay datos disponibles para este reporte.</p>;

    if (reportType === 'ventas_mensual') {
      return (
        <div className="report-result" id="report-print-area">
          <h2 className="report-title">REPORTE DE VENTAS MENSUAL</h2>
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>MES</th>
                  <th>No. PEDIDOS</th>
                  <th>TOTAL VENTAS</th>
                </tr>
              </thead>
              <tbody>
                {reportData.map((row, i) => (
                  <tr key={i}>
                    <td>{row.mes}</td>
                    <td>{row.numPedidos}</td>
                    <td>${Number(row.totalVentas).toLocaleString('es-MX')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button type="button" className="btn-black no-print" onClick={() => window.print()}>IMPRIMIR</button>
        </div>
      );
    }

    if (reportType === 'top_vendidos') {
      return (
        <div className="report-result" id="report-print-area">
          <h2 className="report-title">PRODUCTOS MAS VENDIDOS (TOP 5)</h2>
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>PRODUCTO</th>
                  <th>CATEGORIA</th>
                  <th>UNIDADES VENDIDAS</th>
                  <th>INGRESOS TOTALES</th>
                </tr>
              </thead>
              <tbody>
                {reportData.map((row, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{row.producto}</td>
                    <td>{row.categoria}</td>
                    <td>{row.totalVendidos}</td>
                    <td>${Number(row.totalIngresos).toLocaleString('es-MX')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button type="button" className="btn-black no-print" onClick={() => window.print()}>IMPRIMIR</button>
        </div>
      );
    }

    if (reportType === 'auditoria_fisica') {
      const totalValor = reportData.reduce((acc, r) => acc + r.stockSistema * r.precio, 0);
      return (
        <div className="report-result" id="report-print-area">
          <h2 className="report-title">INVENTARIO PARA AUDITORIA (FISICO VS SISTEMA)</h2>
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>PRODUCTO</th>
                  <th>CATEGORIA</th>
                  <th>STOCK SISTEMA</th>
                  <th>PRECIO UNITARIO</th>
                  <th>VALOR TOTAL</th>
                </tr>
              </thead>
              <tbody>
                {reportData.map((row, i) => (
                  <tr key={i}>
                    <td>{row.producto}</td>
                    <td>{row.categoria}</td>
                    <td>{row.stockSistema}</td>
                    <td>${Number(row.precio).toLocaleString('es-MX')}</td>
                    <td>${Number(row.stockSistema * row.precio).toLocaleString('es-MX')}</td>
                  </tr>
                ))}
                <tr className="report-total-row">
                  <td colSpan="4"><strong>VALOR TOTAL EN INVENTARIO</strong></td>
                  <td><strong>${Number(totalValor).toLocaleString('es-MX')}</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
          <button type="button" className="btn-black no-print" onClick={() => window.print()}>IMPRIMIR</button>
        </div>
      );
    }

    if (reportType === 'bajo_stock') {
      return (
        <div className="report-result" id="report-print-area">
          <h2 className="report-title">ALERTA DE BAJO STOCK (CRITICO)</h2>
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>PRODUCTO</th>
                  <th>CATEGORIA</th>
                  <th>STOCK ACTUAL</th>
                  <th>PRECIO</th>
                  <th>ALERTA</th>
                </tr>
              </thead>
              <tbody>
                {reportData.map((row, i) => (
                  <tr key={i}>
                    <td>{row.producto}</td>
                    <td>{row.categoria}</td>
                    <td style={{ color: row.stockActual === 0 ? '#cc0000' : '#cc6600', fontWeight: 'bold' }}>{row.stockActual}</td>
                    <td>${Number(row.precio).toLocaleString('es-MX')}</td>
                    <td>
                      <span className={`badge-alert ${row.alerta === 'SIN STOCK' ? 'badge-danger' : 'badge-warning'}`}>
                        {row.alerta}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button type="button" className="btn-black no-print" onClick={() => window.print()}>IMPRIMIR</button>
        </div>
      );
    }

    return null;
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
            <div style={{ overflowX: 'auto' }}>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID PEDIDO</th>
                    <th>CLIENTE</th>
                    <th>FECHA</th>
                    <th>PRODUCTOS</th>
                    <th>TOTAL</th>
                    <th>ESTATUS</th>
                    <th>ACCION</th>
                  </tr>
                </thead>
                <tbody>
                  {pedidos.length === 0 && (
                    <tr>
                      <td colSpan="7">No hay pedidos registrados.</td>
                    </tr>
                  )}
                  {pedidos.map((pedido) => (
                    <tr key={pedido.pedido_id}>
                      <td><strong>{pedido.pedido_id}</strong></td>
                      <td>{pedido.username}</td>
                      <td>{new Date(pedido.fecha).toLocaleDateString('es-MX')}</td>
                      <td style={{ textAlign: 'left', fontSize: '0.85rem' }}>
                        {(pedido.detalles || []).map((d, i) => (
                          <div key={i}>{d.nameproduct} ×{d.qty}</div>
                        ))}
                      </td>
                      <td>${Number(pedido.total).toLocaleString('es-MX')}</td>
                      <td>
                        <select
                          className="status-select"
                          value={pedidoStatuses[pedido.pedido_id] || pedido.status}
                          onChange={(e) => handlePedidoStatusChange(pedido.pedido_id, e.target.value)}
                        >
                          <option value="Pago confirmado">Pago confirmado</option>
                          <option value="Procesado">Procesado</option>
                          <option value="Empaquetando">Empaquetando</option>
                          <option value="Enviandose">Enviandose</option>
                          <option value="Entregado">Entregado</option>
                        </select>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn-black btn-small"
                          onClick={() => handleUpdatePedidoStatus(pedido.pedido_id)}
                        >
                          ACTUALIZAR
                        </button>
                        {pedidosMsg[pedido.pedido_id] && (
                          <div style={{ fontSize: '0.75rem', marginTop: '5px', color: pedidosMsg[pedido.pedido_id].ok ? 'green' : 'red' }}>
                            {pedidosMsg[pedido.pedido_id].text}
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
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
                  <select id="reporteSelect" value={reportType} onChange={handleReportTypeChange}>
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
                  <button type="button" onClick={handleReportPreview} className="btn-black" disabled={reportLoading}>
                    {reportLoading ? 'CARGANDO...' : 'VER VISTA PREVIA / IMPRIMIR'}
                  </button>
                </div>
              </div>

              {renderReport()}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default Admin;
