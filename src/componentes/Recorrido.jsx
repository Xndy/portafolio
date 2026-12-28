import { useRef } from 'react'
import { experiencia } from '../datos.js'
import { Icono } from './Iconos.jsx'

const aAnios = ([a, m]) => a + (m - 1) / 12
const hoy = new Date()
const AHORA = hoy.getFullYear() + (hoy.getMonth() + 1) / 12
const INICIO = 2016
const FIN = Math.ceil(AHORA)
const pos = (v) => ((v - INICIO) / (FIN - INICIO)) * 100
const marcas = Array.from({ length: Math.ceil((FIN - INICIO) / 2) }, (_, i) => INICIO + i * 2)
// Cada puesto se identifica por sus años.
const anios = (e) => `${e.inicio[0]} – ${e.fin ? e.fin[0] : 'Actualidad'}`
const duracion = ({ inicio, fin }) => {
  const [a, m] = fin ?? [hoy.getFullYear(), hoy.getMonth() + 1]
  const total = (a - inicio[0]) * 12 + m - inicio[1] + 1
  const partes = [[Math.floor(total / 12), 'año', 'años'], [total % 12, 'mes', 'meses']]
  return partes.filter(([n]) => n).map(([n, uno, varios]) => `${n} ${n === 1 ? uno : varios}`).join(' y ')
}

export default function Recorrido() {
  const pista = useRef(null)
  const mover = (d) => pista.current.scrollBy({ left: d * pista.current.firstChild.offsetWidth, behavior: 'smooth' })
  return (
    <section id="experiencia" className="seccion">
      <div className="ancho">
        <h2><span>Mi</span> experiencia</h2>
        <div className="panel">
          <div className="barras">
            {experiencia.map((e) => {
              const ini = pos(aAnios(e.inicio))
              const fin = pos(e.fin ? aAnios(e.fin) + 1 / 12 : AHORA)
              return (
                <div className="fila" key={e.fechas}>
                  <span>{anios(e)}</span>
                  <div className="riel"><i style={{ left: `${ini}%`, width: `${fin - ini}%` }} /></div>
                </div>
              )
            })}
            <div className="fila eje" aria-hidden="true"><span /><div className="riel">{marcas.map((m) => <b key={m} style={{ left: `${pos(m)}%` }}>{m}</b>)}</div></div>
          </div>
          <p className="panel-titulo">Más de 8 años de desarrollo</p>
        </div>
      </div>
      <div className="carrusel" ref={pista} tabIndex="0" role="group" aria-label="Puestos de trabajo">
        {experiencia.map((e, i) => (
          <article className={`puesto tono${i % 4}`} key={e.fechas}>
            <h3>{e.cargo}</h3>
            <ul>{e.tareas.map((t) => <li key={t}>{t}</li>)}</ul>
            <p>{e.fechas} · {duracion(e)}</p>
          </article>
        ))}
      </div>
      <div className="ancho flechas">
        <button type="button" onClick={() => mover(-1)} aria-label="Puesto anterior"><Icono n="izquierda" /></button>
        <button type="button" onClick={() => mover(1)} aria-label="Puesto siguiente"><Icono n="derecha" /></button>
      </div>
    </section>
  )
}
