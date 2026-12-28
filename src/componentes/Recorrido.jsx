import { actividades } from '../datos.js'

export default function Recorrido() {
  return (
    <section id="experiencia" className="seccion ancho">
      <h2><span>Mi</span> experiencia</h2>
      <p className="entrada"><b>Más de 8 años</b> creando sistemas empresariales, web y móviles para instituciones públicas y privadas.</p>
      <ul className="actividades">
        {actividades.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
      </ul>
    </section>
  )
}
