import React, { useMemo, useState } from 'react';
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

  const currentStock = useMemo(() => {
    if (activeTab !== 'inventario') {
      return 0;
    }
    return 25;
  }, [activeTab]);

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setPreviewImage(String(reader.result));
    reader.readAsDataURL(file);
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
            <form className="admin-grid">
              <div className="column-data">
                <h1>NUEVO PRODUCTO</h1>
                <label>NOMBRE DEL JERSEY</label>
                <input type="text" placeholder="Ej. Argentina Local 2026" />
                <div className="row">
                  <div>
                    <label>CATEGORIA</label>
                    <select>
                      <option>Jerseys</option>
                      <option>Calzado</option>
                      <option>Accesorios</option>
                    </select>
                  </div>
                  <div>
                    <label>PRECIO ($)</label>
                    <input type="number" placeholder="1299" />
                  </div>
                  <div>
                    <label>STOCK INICIAL</label>
                    <input type="number" placeholder="Ej. 20" min="0" />
                  </div>
                </div>
                <label>DESCRIPCION</label>
                <textarea rows="4"></textarea>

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
                <input type="file" id="fileInput" className="file-input" onChange={handleImageChange} />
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
                    <th>Categoria</th>
                    <th>Precio</th>
                    <th>Accion</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>#1</td>
                    <td>
                      <img
                        src="/images/SLIDE 2.jpg"
                        alt="Jersey Barcelona 2024/25"
                        style={{ width: '200px', height: '150px', objectFit: 'cover', borderRadius: '15px' }}
                      />
                    </td>
                    <td>Jersey Barcelona 2024/25</td>
                    <td>Jerseys</td>
                    <td>$1299</td>
                    <td>
                      <button type="button" className="delete-btn" title="Eliminar Producto">
                        ELIMINAR
                      </button>
                    </td>
                  </tr>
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
                <select id="prod-select">
                  <option value="25">Jersey Real Madrid Local (Stock: 25)</option>
                  <option value="10">Jersey Argentina Local (Stock: 10)</option>
                </select>

                <div className="row">
                  <div>
                    <label>STOCK ACTUAL</label>
                    <input
                      type="number"
                      id="current-stock"
                      value={currentStock}
                      readOnly
                      style={{ background: '#e9e9e9', cursor: 'not-allowed' }}
                    />
                  </div>
                  <div>
                    <label>CANTIDAD A ANADIR</label>
                    <input type="number" id="add-stock" placeholder="+0" />
                  </div>
                </div>

                <button type="button" className="btn-black">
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
