import { Fragment, useState } from 'react'
import { experiencia } from '../datos.js'

const hoy = new Date()
const duracion = ({ inicio, fin }) => {
  const [a, m] = fin ?? [hoy.getFullYear(), hoy.getMonth() + 1]
  const total = (a - inicio[0]) * 12 + m - inicio[1] + 1
  const partes = [[Math.floor(total / 12), 'año', 'años'], [total % 12, 'mes', 'meses']]
  return partes.filter(([n]) => n).map(([n, uno, varios]) => `${n} ${n === 1 ? uno : varios}`).join(' y ')
}

export default function Recorrido() {
  const [activo, setActivo] = useState(0)
  return (
    <section id="experiencia" className="seccion ancho">
      <h2><span>Mi</span> experiencia</h2>
      <p className="entrada"><b>Más de 8 años</b> creando sistemas empresariales, web y móviles para instituciones públicas y privadas.</p>
      {/* Cada detalle va tras su botón: en móvil se abre debajo; en escritorio ocupa la columna derecha. */}
      <div className="recorrido">
        {experiencia.map((e, i) => (
          <Fragment key={e.fechas}>
            <button type="button" className="puesto" aria-expanded={i === activo} aria-controls={`puesto-${i}`} onClick={() => setActivo(i)}>
              <span className="anio" aria-hidden="true">{e.inicio[0]}</span>
              <span><b>{e.cargo}</b><small>{e.fechas}</small></span>
            </button>
            <article id={`puesto-${i}`} className={i === activo ? 'detalle visible' : 'detalle'}>
              <div className="cabecera">
                <h3>{e.cargo}</h3>
                {!e.fin && <span className="actual">Actual</span>}
                <p>{e.fechas}</p>
                <p className="duracion">{duracion(e)}</p>
              </div>
              <h4>{e.fin ? 'Qué hice' : 'Qué hago'}</h4>
              <ul>{e.tareas.map((t) => <li key={t}>{t}</li>)}</ul>
            </article>
          </Fragment>
        ))}
      </div>
    </section>
  )
}
