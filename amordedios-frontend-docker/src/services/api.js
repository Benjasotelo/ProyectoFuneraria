const API_URL = "http://localhost:8080/api";

async function manejarRespuesta(response) {
  if (!response.ok) {
    const mensaje = await response.text();
    throw new Error(mensaje || `Error ${response.status}`);
  }
  return response.status === 204 ? null : response.json();
}

export async function login(email, password) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return manejarRespuesta(response);
}

export async function registrar(nombre, email, password) {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre, email, password }),
  });
  return manejarRespuesta(response);
}

export async function getServicios() {
  const response = await fetch(`${API_URL}/servicios`);
  return manejarRespuesta(response);
}

export async function crearServicio(servicio, token) {
  const response = await fetch(`${API_URL}/servicios`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(servicio),
  });
  return manejarRespuesta(response);
}

export async function actualizarServicio(id, servicio, token) {
  const response = await fetch(`${API_URL}/servicios/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(servicio),
  });
  return manejarRespuesta(response);
}

export async function eliminarServicio(id, token) {
  const response = await fetch(`${API_URL}/servicios/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return manejarRespuesta(response);
}