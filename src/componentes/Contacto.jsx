import { useState } from 'react'
import { persona } from '../datos.js'
import { Icono } from './Iconos.jsx'

export default function Contacto() {
  const [f, setF] = useState({ nombre: '', asunto: '', mensaje: '' })
  const [aviso, setAviso] = useState('')
  const campo = (id) => ({ id, name: id, required: true, value: f[id], onChange: (e) => setF({ ...f, [id]: e.target.value }) })

  // Sin backend: abre el programa de correo de la persona con el mensaje ya escrito.
  const enviar = (e) => {
    e.preventDefault()
    const cuerpo = `${f.mensaje.trim()}\r\n\r\n${f.nombre.trim()}`
    window.location.href = `mailto:${persona.correo}?subject=${encodeURIComponent(f.asunto.trim())}&body=${encodeURIComponent(cuerpo)}`
    setAviso(`Se abrió tu programa de correo con el mensaje listo. Si no ves nada, escribe a ${persona.correo}.`)
  }
  return (
    <section id="contacto" className="seccion">
      <div className="ancho">
        <h2><span>Entremos</span> en contacto</h2>
        <form className="ventana" onSubmit={enviar}>
          <div className="titulo-ventana"><i /><i /><i /><b>Nuevo mensaje</b></div>
          <div className="linea"><span>Para:</span><span className="destino">{persona.correo}</span></div>
          <div className="linea"><label htmlFor="nombre">Nombre:</label><input {...campo('nombre')} autoComplete="name" placeholder="Escribe tu nombre" /></div>
          <div className="linea"><label htmlFor="asunto">Asunto:</label><input {...campo('asunto')} placeholder="Escribe el asunto" /></div>
          <textarea {...campo('mensaje')} rows="8" aria-label="Mensaje" placeholder="Escribe tu mensaje…" />
          <div className="pie-ventana"><p role="status">{aviso}</p><button className="boton negro">Enviar</button></div>
        </form>
        <ul className="vias">
          <li><a href={`mailto:${persona.correo}`}><Icono n="correo" />Correo</a></li>
          <li><a href={`tel:${persona.telefonoEnlace}`}><Icono n="telefono" />{persona.telefono}</a></li>
          <li><a href={`https://wa.me/${persona.whatsapp}`} target="_blank" rel="noreferrer"><Icono n="whatsapp" />WhatsApp</a></li>
        </ul>
      </div>
    </section>
  )
}
