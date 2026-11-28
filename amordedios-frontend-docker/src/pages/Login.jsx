import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { login, registrar } from '../services/api';

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    nombre: '',
    telefono: ''
  });
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const { iniciarSesion } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setCargando(true);

    try {
      if (isRegister) {
        const data = await registrar(formData.nombre, formData.email, formData.password);
        iniciarSesion(data);
        navigate('/');
      } else {
        const data = await login(formData.email, formData.password);
        iniciarSesion(data);
        navigate('/');
      }
    } catch (err) {
      setError(err.message || 'Ocurrió un error. Intenta nuevamente.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <main>
      <section className="hero">
        <div className="contenedor text-center mb-3">
          <span className="hero-eslogan-destacado">Portal de Clientes</span>
          <h1 className="hero-titulo-principal">
            {isRegister ? 'Crear una Cuenta' : 'Iniciar Sesión'}
          </h1>
          <p className="text-muted mx-auto mt-2 texto-login">
            Accede para gestionar tus cotizaciones, revisar el estado de tus planes reservados o solicitar asistencia personalizada.
          </p>
        </div>
      </section>

      <section className="seccion">
        <div className="row justify-content-center mx-0">
          <div className="col-12 col-md-8 col-lg-5">
          <div className="card shadow-sm border-warning-subtle p-3 p-md-4">
            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              {isRegister && (
                <>
                  <div className="mb-3">
                    <label htmlFor="login-nombre" className="form-label fw-bold">Nombre Completo</label>
                    <input
                      type="text"
                      name="nombre"
                      id="login-nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      required
                      placeholder="Ej. Carlos Mendoza"
                  className="form-control"
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="login-telefono" className="form-label fw-bold">Teléfono de Contacto</label>
                    <input
                      type="tel"
                      name="telefono"
                      id="login-telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      required
                      placeholder="+56 9 1234 5678"
                  className="form-control"
                    />
                  </div>
                </>
              )}

              <div className="mb-3">
                <label htmlFor="login-email" className="form-label fw-bold">Correo Electrónico</label>
                <input
                  type="email"
                  name="email"
                      id="login-email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="ejemplo@correo.cl"
                  className="form-control"
                />
              </div>

              <div className="mb-3">
                <label htmlFor="login-password" className="form-label fw-bold">Contraseña</label>
                <input
                  type="password"
                  name="password"
                      id="login-password"
                  autoComplete={isRegister ? "new-password" : "current-password"}
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="••••••••"
                  className="form-control"
                />
              </div>

              <button
                type="submit"
                className="btn btn-warning btn-lg w-100 fw-bold text-white boton-login"
                disabled={cargando}
              >
                {cargando ? 'Procesando...' : (isRegister ? 'Registrarse' : 'Ingresar')}
              </button>
            </form>

            <div className="text-center mt-4">
              {isRegister ? (
                <p>
                  ¿Ya tienes una cuenta?{' '}
                  <button
                    type="button"
                    className="btn btn-link p-0 fw-bold text-warning align-baseline"
                    onClick={() => { setIsRegister(false); setError(''); }}
                  >
                    Inicia Sesión aquí
                  </button>
                </p>
              ) : (
                <p>
                  ¿No tienes una cuenta aún?{' '}
                  <button
                    type="button"
                    className="btn btn-link p-0 fw-bold text-warning align-baseline"
                    onClick={() => { setIsRegister(true); setError(''); }}
                  >
                    Regístrate aquí
                  </button>
                </p>
              )}
            </div>
          </div>
          </div>
        </div>
      </section>
    </main>
  );
}