import { actividades, experiencia } from '../datos.js'

const aAnios = ([a, m]) => a + (m - 1) / 12
const hoy = new Date()
const AHORA = hoy.getFullYear() + (hoy.getMonth() + 1) / 12
const INICIO = 2016
const FIN = Math.ceil(AHORA)
const pos = (v) => ((v - INICIO) / (FIN - INICIO)) * 100
const marcas = Array.from({ length: Math.ceil((FIN - INICIO) / 2) }, (_, i) => INICIO + i * 2)
// Cada puesto se identifica por sus años.
const anios = (e) => `${e.inicio[0]} – ${e.fin ? e.fin[0] : 'Actualidad'}`

export default function Recorrido() {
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
        <ul className="actividades">
          {actividades.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
        </ul>
      </div>
    </section>
  )
}
