import axios from 'axios'

const API = import.meta.env.VITE_API_URL + '/api'

// Función helper que agrega el token a cada pedido
const config = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`
  }
})

// ─── CLASES ───────────────────────────────────────────

export const obtenerClases = async () => {
  const res = await axios.get(`${API}/admin/clases`, config())
  return res.data
}

export const crearClase = async (datos) => {
  const res = await axios.post(`${API}/admin/clases`, datos, config())
  return res.data
}

export const editarClase = async (id, datos) => {
  const res = await axios.put(`${API}/admin/clases/${id}`, datos, config())
  return res.data
}

// ─── HORARIOS ─────────────────────────────────────────

export const obtenerHorariosAdmin = async () => {
  const res = await axios.get(`${API}/admin/horarios`, config())
  return res.data
}

export const crearHorario = async (datos) => {
  const res = await axios.post(`${API}/admin/horarios`, datos, config())
  return res.data
}

export const editarHorario = async (id, datos) => {
  const res = await axios.put(`${API}/admin/horarios/${id}`, datos, config())
  return res.data
}

export const eliminarHorario = async (id) => {
  const res = await axios.delete(`${API}/admin/horarios/${id}`, config())
  return res.data
}

// ─── USUARIOS ─────────────────────────────────────────

export const obtenerUsuarios = async () => {
  const res = await axios.get(`${API}/admin/usuarios`, config())
  return res.data
}

export const cambiarRol = async (id, rol) => {
  const res = await axios.put(`${API}/admin/usuarios/${id}/rol`, { rol }, config())
  return res.data
}

// Devuelve la contraseña temporal generada. Solo se ve una vez.
export const restablecerPassword = async (id) => {
  const res = await axios.put(`${API}/admin/usuarios/${id}/restablecer-password`, {}, config())
  return res.data
}

// ─── RESERVAS ─────────────────────────────────────────
export const verificarClase = async (id) => {
  const res = await axios.get(`${API}/admin/clases/${id}/verificar`, config())
  return res.data
}
export const obtenerReservas = async () => {
  const res = await axios.get(`${API}/admin/reservas`, config())
  return res.data
}

export const confirmarPagoEfectivo = async (id) => {
  const res = await axios.put(`${API}/admin/reservas/${id}/confirmar-pago`, {}, config())
  return res.data
}
// El mostrador cancela una reserva sin pagar (una paga, no).
export const cancelarReservaAdmin = async (id) => {
  const res = await axios.put(`${API}/admin/reservas/${id}/cancelar`, {}, config())
  return res.data
}
export const obtenerProfesores = async () => {
  const res = await axios.get(`${API}/admin/profesores`, config())
  return res.data
}

// Dar de baja (activo: false) o reactivar (activo: true), sin borrar al usuario.
export const cambiarEstadoUsuario = async (id, activo) => {
  const res = await axios.put(`${API}/admin/usuarios/${id}/estado`, { activo }, config())
  return res.data
}

export const obtenerActividad = async (limite = 150) => {
  const res = await axios.get(`${API}/admin/actividad?limite=${limite}`, config())
  return res.data
}
// vence: "AAAA-MM-DD", o null para borrarlo
export const cambiarApto = async (id, vence) => {
  const res = await axios.put(`${API}/admin/usuarios/${id}/apto`, { vence }, config())
  return res.data
}

export const obtenerEstadisticas = async () => {
  const res = await axios.get(`${API}/admin/estadisticas`, config())
  return res.data
}

// ─── CUOTAS ───────────────────────────────────────────

export const obtenerCuotas = async () => {
  const res = await axios.get(`${API}/admin/cuotas`, config())
  return res.data
}

export const guardarConfigCuota = async (datos) => {
  const res = await axios.put(`${API}/admin/cuotas/config`, datos, config())
  return res.data
}

export const registrarPagoCuota = async (usuario_id, datos) => {
  const res = await axios.post(`${API}/admin/cuotas/${usuario_id}/pago`, datos, config())
  return res.data
}

// vence: "AAAA-MM-DD", o null para dejarlo sin cuota
export const corregirVenceCuota = async (usuario_id, vence) => {
  const res = await axios.put(`${API}/admin/cuotas/${usuario_id}/vence`, { vence }, config())
  return res.data
}

export const obtenerPagosCuota = async (usuario_id) => {
  const res = await axios.get(`${API}/admin/cuotas/${usuario_id}/pagos`, config())
  return res.data
}

// plan_id: el plan que queda, o null para sacárselo. No cobra.
export const asignarPlanSocio = async (usuario_id, plan_id) => {
  const res = await axios.put(`${API}/admin/cuotas/${usuario_id}/plan`, { plan_id }, config())
  return res.data
}

// ─── CAJA ─────────────────────────────────────────────

// fecha: "AAAA-MM-DD"
export const obtenerCaja = async (fecha) => {
  const res = await axios.get(`${API}/admin/caja`, { ...config(), params: { fecha } })
  return res.data
}

export const obtenerCobros = async (desde, hasta) => {
  const res = await axios.get(`${API}/admin/caja/cobros`, { ...config(), params: { desde, hasta } })
  return res.data
}

// datos: { contado_efectivo, nota }
export const cerrarCaja = async (fecha, datos) => {
  const res = await axios.put(`${API}/admin/caja/${fecha}/cierre`, datos, config())
  return res.data
}

// ─── PLANES ───────────────────────────────────────────

export const obtenerPlanesAdmin = async () => {
  const res = await axios.get(`${API}/admin/planes`, config())
  return res.data
}

export const crearPlan = async (datos) => {
  const res = await axios.post(`${API}/admin/planes`, datos, config())
  return res.data
}

// datos: el plan entero, o solo { activo } para el interruptor
export const editarPlan = async (id, datos) => {
  const res = await axios.put(`${API}/admin/planes/${id}`, datos, config())
  return res.data
}

export const eliminarPlan = async (id) => {
  const res = await axios.delete(`${API}/admin/planes/${id}`, config())
  return res.data
}

// ─── FOTOS ────────────────────────────────────────────

// imagen: data URL JPG ya comprimida
export const guardarFotoSocio = async (id, imagen) => {
  const res = await axios.put(`${API}/admin/usuarios/${id}/foto`, { imagen }, config())
  return res.data
}

export const borrarFotoSocio = async (id) => {
  const res = await axios.delete(`${API}/admin/usuarios/${id}/foto`, config())
  return res.data
}

// ─── CUENTA DE LA PUERTA Y SESIONES ───────────────────

export const crearCuentaPuerta = async (datos) => {
  const res = await axios.post(`${API}/admin/cuentas-puerta`, datos, config())
  return res.data
}

export const cerrarSesionesUsuario = async (id) => {
  const res = await axios.put(`${API}/admin/usuarios/${id}/cerrar-sesiones`, {}, config())
  return res.data
}

// ─── SOCIOS EN RIESGO ─────────────────────────────────

export const obtenerRiesgo = async (dias) => {
  const res = await axios.get(`${API}/admin/riesgo`, { ...config(), params: { dias } })
  return res.data
}

export const anotarContactoRiesgo = async (id, motivo) => {
  const res = await axios.post(`${API}/admin/riesgo/${id}/contacto`, { motivo }, config())
  return res.data
}
