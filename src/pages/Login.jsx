import { useState, useEffect } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { loginUsuario } from '../services/authService'
import { useAuth } from '../context/AuthContext'
import { inicioDe } from '../components/RutaProtegida'
import { IconoOjo, IconoOjoTachado, IconoWhatsapp } from '../components/Iconos'
import { linkContactoGimnasio } from '../utils/whatsapp'
import logoGimnasio from './img/logo.webp'
import { GIMNASIO } from '../config/gimnasio'
import { verMotivoSalida, olvidarMotivoSalida } from '../utils/salida'
import { obtenerVersionLegal } from '../services/legalService'

// Sin número cargado queda en null y el botón no aparece.
const linkAyuda = linkContactoGimnasio('Hola, olvidé mi contraseña de la app. ¿Me la pueden restablecer?')

export default function Login() {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [verClave, setVerClave] = useState(false)
  const [error, setError]       = useState('')
  const [cargando, setCargando] = useState(false)
  // No hay recuperación por email todavía: la restablece el gimnasio desde el
  // panel. Sin decirlo acá, el socio que la olvidó no tenía por dónde seguir.
  const [verAyuda, setVerAyuda] = useState(false)
  // Por qué se cerró la sesión, si no fue la persona (utils/salida.js).
  const [aviso] = useState(verMotivoSalida)
  useEffect(() => { olvidarMotivoSalida() }, [])
  // Los links a los términos aparecen cuando el servidor los tiene prendidos.
  const [hayLegal, setHayLegal] = useState(false)
  useEffect(() => { obtenerVersionLegal().then(v => setHayLegal(v > 0)) }, [])

  const navigate = useNavigate()
  const { usuario, guardarSesion } = useAuth()

  // Con la sesión abierta no hay nada que completar. La app instalada abre
  // siempre en "/", así que antes pedía email y contraseña cada vez.
  const destino = usuario && inicioDe(usuario.rol)
  if (destino) return <Navigate to={destino} replace />

  const enviar = async (e) => {
    e.preventDefault()

    if (!email.trim() || !password) {
      setError('Completá tu email y tu contraseña')
      return
    }

    setError('')
    setCargando(true)

    try {
      const datos = await loginUsuario(email.trim(), password)
      guardarSesion(datos.token, datos.usuario)
      navigate(inicioDe(datos.usuario.rol) || '/horarios', { replace: true })
    } catch (err) {
      setError(
        err.response?.data?.error ||
        (err.response ? 'No pudimos iniciar sesión' : 'No pudimos conectar con el gimnasio. Revisá tu conexión.')
      )
    } finally {
      setCargando(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm">

        <div className="mb-8 text-center">
          <img
            src={logoGimnasio}
            alt={GIMNASIO.nombre}
            className="mx-auto mb-4 h-28 w-auto"
            style={{ filter: 'drop-shadow(0 6px 14px rgba(0,0,0,.45))' }}
          />
          <h1 className="text-xl font-bold tracking-tight">Bienvenido de nuevo</h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--color-texto-2)' }}>
            Ingresá para reservar tus clases
          </p>
        </div>

        {aviso && (
          <p
            className="aparecer mb-4 rounded-xl px-4 py-3 text-sm"
            style={{ backgroundColor: 'var(--color-alerta-bajo)', color: 'var(--color-alerta)', border: '1px solid var(--color-alerta)' }}
            role="status"
          >
            {aviso}
          </p>
        )}

        <form onSubmit={enviar} className="tarjeta flex flex-col gap-4 p-6" noValidate>
          <div>
            <label htmlFor="email" className="etiqueta-campo">Email</label>
            <input
              id="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="tu@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className={`campo ${error ? 'campo-error' : ''}`}
            />
          </div>

          <div>
            <label htmlFor="password" className="etiqueta-campo">Contraseña</label>
            <div className="relative">
              <input
                id="password"
                type={verClave ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Tu contraseña"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className={`campo pr-12 ${error ? 'campo-error' : ''}`}
              />
              <button
                type="button"
                onClick={() => setVerClave(v => !v)}
                aria-label={verClave ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                className="absolute right-1 top-1/2 -translate-y-1/2 rounded-lg p-2.5 transition-colors hover:bg-tinte/5"
                style={{ color: 'var(--color-texto-3)' }}
              >
                {verClave ? <IconoOjoTachado size={19} /> : <IconoOjo size={19} />}
              </button>
            </div>
          </div>

          {error && (
            <p
              className="rounded-lg px-3 py-2 text-sm"
              style={{ backgroundColor: 'var(--color-error-bajo)', color: 'var(--color-error)' }}
              role="alert"
            >
              {error}
            </p>
          )}

          <button type="submit" disabled={cargando} className="btn btn-primario btn-bloque mt-1">
            {cargando ? 'Ingresando…' : 'Ingresar'}
          </button>

          <button
            type="button"
            onClick={() => setVerAyuda(v => !v)}
            aria-expanded={verAyuda}
            aria-controls="ayuda-clave"
            className="-my-1 inline-flex min-h-11 items-center justify-center text-sm underline-offset-4 hover:underline"
            style={{ color: 'var(--color-texto-2)' }}
          >
            ¿Olvidaste tu contraseña?
          </button>
          {verAyuda && (
            <div
              id="ayuda-clave"
              className="aparecer rounded-xl px-4 py-3 text-sm leading-relaxed"
              style={{ backgroundColor: 'var(--color-elevado)', color: 'var(--color-texto-2)' }}
            >
              <p>
                Pedí en el gimnasio que te la restablezcan. Te dan una contraseña temporal
                y, al entrar, elegís una nueva.
              </p>
              {linkAyuda && (
                <a
                  href={linkAyuda}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-contorno btn-chico mt-3"
                >
                  <IconoWhatsapp size={14} /> Pedirla por WhatsApp
                </a>
              )}
            </div>
          )}
        </form>

        <p className="mt-6 text-center text-sm" style={{ color: 'var(--color-texto-2)' }}>
          ¿No tenés cuenta?{' '}
          <button
            onClick={() => navigate('/registro')}
            className="font-semibold underline-offset-4 hover:underline"
            style={{ color: 'var(--color-acento)' }}
          >
            Registrate
          </button>
        </p>

        {hayLegal && (
          <p className="mt-4 text-center text-xs" style={{ color: 'var(--color-texto-3)' }}>
            <button onClick={() => navigate('/terminos')} className="inline-flex min-h-11 items-center px-2 underline-offset-4 hover:underline">Términos y condiciones</button>
            {' · '}
            <button onClick={() => navigate('/privacidad')} className="inline-flex min-h-11 items-center px-2 underline-offset-4 hover:underline">Privacidad</button>
          </p>
        )}
      </div>
    </div>
  )
}
