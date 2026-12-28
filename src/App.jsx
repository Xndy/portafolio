import { useLayoutEffect, useState } from 'react'
import Contacto from './componentes/Contacto.jsx'
import Recorrido from './componentes/Recorrido.jsx'
import { Avatar, Paisaje, Pase } from './componentes/Dibujos.jsx'
import { Icono, IconoSitio, Logo } from './componentes/Iconos.jsx'
import { arquitectura, formacion, herramientas, idiomas, persona, portales, sobreMi, soluwallet, turismo } from './datos.js'

const enlaces = [['sobre-mi', 'Sobre mí'], ['competencias', 'Competencias'], ['experiencia', 'Experiencia'], ['proyectos', 'Proyectos'], ['contacto', 'Contacto']]
const wa = `https://wa.me/${persona.whatsapp}`

function temaInicial() {
  try {
    const t = localStorage.getItem('tema')
    if (t) return t
  } catch { /* almacenamiento bloqueado */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'oscuro' : 'claro'
}

function Barra() {
  const [tema, setTema] = useState(temaInicial)
  const [abierto, setAbierto] = useState(false)
  useLayoutEffect(() => { document.documentElement.dataset.tema = tema }, [tema])
  const cambiar = () => {
    const t = tema === 'oscuro' ? 'claro' : 'oscuro'
    setTema(t)
    try { localStorage.setItem('tema', t) } catch { /* almacenamiento bloqueado */ }
  }
  return (
    <header>
      <div className="barra">
        <a className="marca" href="#inicio" aria-label="Inicio">[{persona.marca}]</a>
        <button type="button" className="menu" aria-expanded={abierto} aria-controls="nav" onClick={() => setAbierto(!abierto)}>Menú</button>
        <nav id="nav" className={abierto ? 'abierto' : ''} aria-label="Principal">
          {enlaces.map(([id, t]) => <a key={id} href={`#${id}`} onClick={() => setAbierto(false)}>{t}</a>)}
        </nav>
        <div className="acciones-barra">
          <a href={`mailto:${persona.correo}`} aria-label="Correo"><Icono n="correo" /></a>
          <a href={wa} target="_blank" rel="noreferrer" aria-label="WhatsApp"><Icono n="whatsapp" /></a>
          <button type="button" role="switch" className="interruptor" aria-checked={tema === 'oscuro'} aria-label="Tema oscuro" onClick={cambiar}><i /></button>
        </div>
      </div>
    </header>
  )
}

export default function App() {
  return (
    <>
      <Barra />
      <main>
        <section id="inicio" className="ancho portada">
          <div>
            <h1><span>Soy</span> {persona.nombre}</h1>
            <p>{persona.resumen}</p>
            <div className="botones">
              <a className="boton negro" href="./cv-andy-sanchez.pdf" download>Descargar mi CV</a>
              <a className="boton" href="#contacto">Contactarme <Icono n="enviar" /></a>
            </div>
          </div>
          <Avatar />
        </section>

        <section id="sobre-mi" className="seccion ancho">
          <h2><span>Sobre</span> mí</h2>
          <div className="columnas">
            <div>{sobreMi.map(([t, ps]) => <div className="bloque" key={t}><h3>{t}</h3>{ps.map((p) => <p key={p}>{p}</p>)}</div>)}</div>
            <div>
              <div className="bloque">
                <h3>Formación</h3>
                {formacion.map((x) => <p key={x.titulo}><b>{x.titulo}</b><br />{x.detalle}<br />{x.lugar}, {x.fechas}</p>)}
              </div>
              <div className="bloque"><h3>Idiomas</h3>{idiomas.map(([i, n]) => <p key={i}><b>{i}</b>, {n.toLowerCase()}</p>)}</div>
            </div>
          </div>
        </section>

        <section id="competencias" className="seccion">
          <div className="ancho"><h2><span>Mis</span> competencias</h2></div>
          <ul className="etiquetas ancho" aria-label="Arquitectura">{arquitectura.map((t) => <li key={t}>{t}</li>)}</ul>
          <ul className="fichas ancho">
            {herramientas.map(([n, c, id]) => <li key={n}><Logo id={id} nombre={n} /><p><b>{n}</b><span>{c}</span></p></li>)}
          </ul>
        </section>

        <Recorrido />

        <section id="proyectos" className="seccion proyectos">
          <div className="ancho">
            <h2><span>Mis</span> proyectos</h2>
            <div className="destacado">
              <div>
                <IconoSitio id="soluwallet" nombre={soluwallet.nombre} />
                <h3>{soluwallet.nombre}</h3>
                <p>{soluwallet.texto}</p>
                <a className="boton" href={soluwallet.enlace} target="_blank" rel="noreferrer">Visitar Soluwallet <Icono n="externo" /></a>
              </div>
              <Pase />
            </div>
            <ul className="portales">
              {portales.map(([t, e, url, icono]) => (
                <li key={url}><a href={url} target="_blank" rel="noreferrer"><IconoSitio id={icono} nombre={t} /><h3>{t}</h3><p>{e}</p><span>Visitar <Icono n="externo" /></span></a></li>
              ))}
            </ul>
          </div>
          <div className="turismo"><Paisaje /><div><h3>{turismo.nombre}</h3><p>{turismo.texto}</p></div></div>
        </section>
        <Contacto />
      </main>
      <footer>
        <div className="ancho">
          <p className="marca grande">[{persona.marca}]</p>
          <div><h2>Enlaces</h2>{enlaces.map(([id, t]) => <a key={id} href={`#${id}`}>{t}</a>)}</div>
          <div>
            <h2>Contacto</h2>
            <a href={`mailto:${persona.correo}`}>Correo</a><a href={wa} target="_blank" rel="noreferrer">WhatsApp</a><a href={`tel:${persona.telefonoEnlace}`}>{persona.telefono}</a>
            <span>{persona.ciudad}</span>
          </div>
        </div>
      </footer>
    </>
  )
}
