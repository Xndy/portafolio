import { logos } from '../logos.js'

const trazos = {
  enviar: 'M21 3 10 14M21 3l-7 18-4-7-7-4z',
  correo: 'M3 5h18v14H3zM3 7l9 7 9-7',
  telefono: 'M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z',
  externo: 'M8 5h11v11M19 5 5 19',
}
export function Icono({ n }) {
  return (
    <svg className="icono" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      {n === 'whatsapp'
        ? <path d={logos.whatsapp[1]} fill="currentColor" />
        : <path d={trazos[n]} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  )
}

export function Logo({ id, nombre }) {
  if (!logos[id]) return <span className="iniciales" aria-hidden="true">{nombre.replace(/[^A-Z]/g, '').slice(0, 2)}</span>
  const [color, trazo] = logos[id]
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={trazo} fill={color} /></svg>
}

export function IconoSitio({ id, nombre }) {
  return (
    <div className="sitio" aria-hidden="true">
      {id ? <img src={`${import.meta.env.BASE_URL}iconos/${id}.png`} alt="" width="44" height="44" loading="lazy" /> : nombre.replace(/[^A-Z]/g, '').slice(0, 2)}
    </div>
  )
}
