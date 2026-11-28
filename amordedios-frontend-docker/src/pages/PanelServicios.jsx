import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getServicios, crearServicio, actualizarServicio, eliminarServicio } from '../services/api';

const SERVICIO_VACIO = { titulo: '', descripcion: '', precio: '', categoria: '' };

export default function PanelServicios() {
  const { usuario, token } = useAuth();
  const esAdmin = usuario?.rol === 'ADMIN';

  const [servicios, setServicios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [formulario, setFormulario] = useState(SERVICIO_VACIO);
  const [editandoId, setEditandoId] = useState(null);

  const cargarServicios = async () => {
    setCargando(true);
    setError('');
    try {
      const data = await getServicios();
      setServicios(data);
    } catch (err) {
      setError('No se pudieron cargar los servicios. ¿Está corriendo el backend?');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarServicios();
  }, []);

  const handleChange = (e) => {
    setFormulario({ ...formulario, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const datos = { ...formulario, precio: Number(formulario.precio) };
      if (editandoId) {
        await actualizarServicio(editandoId, datos, token);
      } else {
        await crearServicio(datos, token);
      }
      setFormulario(SERVICIO_VACIO);
      setEditandoId(null);
      cargarServicios();
    } catch (err) {
      setError(err.message || 'Ocurrió un error al guardar el servicio.');
    }
  };

  const handleEditar = (servicio) => {
    setEditandoId(servicio.id);
    setFormulario({
      titulo: servicio.titulo || '',
      descripcion: servicio.descripcion || '',
      precio: servicio.precio || '',
      categoria: servicio.categoria || ''
    });
  };

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Seguro que quieres eliminar este servicio?')) return;
    setError('');
    try {
      await eliminarServicio(id, token);
      cargarServicios();
    } catch (err) {
      setError(err.message || 'Ocurrió un error al eliminar el servicio.');
    }
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    setFormulario(SERVICIO_VACIO);
  };

  return (
    <main style={{ padding: '3rem 1.5rem', minHeight: '70vh' }}>
      <div style={{ maxWidth: '950px', margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'serif', marginBottom: '0.5rem' }}>Panel de Servicios</h1>
        <p className="text-muted" style={{ marginBottom: '2rem' }}>
          Servicios funerarios obtenidos en vivo desde el backend.
          {esAdmin && ' Como eres ADMIN, puedes crear, editar y eliminar servicios.'}
          {!esAdmin && ' Inicia sesión como ADMIN para poder administrarlos.'}
        </p>

        {error && <div className="alert alert-danger">{error}</div>}

        {esAdmin && (
          <div className="card p-3 mb-4">
            <h5>{editandoId ? 'Editar servicio' : 'Crear nuevo servicio'}</h5>
            <form onSubmit={handleSubmit} className="row g-2">
              <div className="col-md-3">
                <input
                  className="form-control"
                  name="titulo"
                  placeholder="Título"
                  value={formulario.titulo}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-4">
                <input
                  className="form-control"
                  name="descripcion"
                  placeholder="Descripción"
                  value={formulario.descripcion}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-2">
                <input
                  className="form-control"
                  name="precio"
                  type="number"
                  placeholder="Precio"
                  value={formulario.precio}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-2">
                <input
                  className="form-control"
                  name="categoria"
                  placeholder="Categoría"
                  value={formulario.categoria}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-1 d-flex gap-1">
                <button type="submit" className="btn btn-warning w-100">
                  {editandoId ? 'Guardar' : 'Crear'}
                </button>
              </div>
              {editandoId && (
                <div className="col-12">
                  <button type="button" className="btn btn-link" onClick={cancelarEdicion}>
                    Cancelar edición
                  </button>
                </div>
              )}
            </form>
          </div>
        )}

        {cargando ? (
          <p>Cargando servicios...</p>
        ) : (
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Título</th>
                <th>Descripción</th>
                <th>Precio</th>
                <th>Categoría</th>
                {esAdmin && <th>Acciones</th>}
              </tr>
            </thead>
            <tbody>
              {servicios.length === 0 && (
                <tr>
                  <td colSpan={esAdmin ? 5 : 4}>No hay servicios registrados todavía.</td>
                </tr>
              )}
              {servicios.map((s) => (
                <tr key={s.id}>
                  <td>{s.titulo}</td>
                  <td>{s.descripcion}</td>
                  <td>${Number(s.precio).toLocaleString('es-CL')}</td>
                  <td>{s.categoria}</td>
                  {esAdmin && (
                    <td className="d-flex gap-2">
                      <button className="btn btn-sm btn-outline-primary" onClick={() => handleEditar(s)}>Editar</button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleEliminar(s.id)}>Eliminar</button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </main>
  );
}