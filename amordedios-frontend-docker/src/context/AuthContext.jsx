import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [token, setToken] = useState(null);
  const [cargando, setCargando] = useState(true);

  // Al cargar la app, revisa si ya había una sesión guardada (persistencia en recargas)
  useEffect(() => {
    const tokenGuardado = localStorage.getItem('token');
    const emailGuardado = localStorage.getItem('email');
    const rolGuardado = localStorage.getItem('rol');

    if (tokenGuardado && emailGuardado && rolGuardado) {
      setToken(tokenGuardado);
      setUsuario({ email: emailGuardado, rol: rolGuardado });
    }
    setCargando(false);
  }, []);

  function iniciarSesion(data) {
    // data = { token, email, rol } -> viene de la respuesta del backend
    localStorage.setItem('token', data.token);
    localStorage.setItem('email', data.email);
    localStorage.setItem('rol', data.rol);
    setToken(data.token);
    setUsuario({ email: data.email, rol: data.rol });
  }

  function cerrarSesion() {
    localStorage.removeItem('token');
    localStorage.removeItem('email');
    localStorage.removeItem('rol');
    setToken(null);
    setUsuario(null);
  }

  return (
    <AuthContext.Provider value={{ usuario, token, iniciarSesion, cerrarSesion, cargando }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}