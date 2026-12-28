// Genera public/cv-andy-sanchez.pdf desde src/datos.js, sin cédula ni referencias personales.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import * as d from '../src/datos.js'

const nav = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
].find(existsSync)
if (!nav) throw new Error('No se encontró Edge ni Chrome para generar el PDF.')

const p = d.persona
const grupos = Object.entries(Object.groupBy(d.herramientas, (h) => h[1]))
const html = `<!doctype html><html lang="es"><meta charset="utf-8"><title>${p.nombre}</title><style>
@page{size:A4;margin:14mm 16mm}body{font:10pt/1.42 'Segoe UI',Arial,sans-serif;color:#111;margin:0}
h1{font-size:23pt;margin:0;line-height:1.1}h2{font-size:12pt;margin:13pt 0 5pt;padding-bottom:2pt;border-bottom:1.2pt solid #111}
h3{font-size:10.5pt;margin:7pt 0 0}p{margin:2pt 0}ul{margin:2pt 0;padding-left:14pt}a{color:inherit}.g{color:#555}h3,li{break-inside:avoid}</style>
<h1>${p.nombre}</h1><p><b>${p.cargo}</b></p><p class="g">${p.telefono} | ${p.correo} | ${p.ciudad}</p>
<h2>Perfil profesional</h2>${d.sobreMi.flatMap((s) => s[1]).map((t) => `<p>${t}</p>`).join('')}
<h2>Experiencia profesional</h2>${d.experiencia.map((e) => `<h3>${e.cargo}, ${e.empresa}</h3><p class="g">${e.fechas}</p><ul>${e.tareas.map((t) => `<li>${t}</li>`).join('')}</ul>`).join('')}
<h2>Proyectos en producción</h2><ul><li>${d.soluwallet.nombre}: <a href="${d.soluwallet.enlace}">${d.soluwallet.enlace}</a></li>${d.portales.map(([t, e, u]) => `<li>${t}, ${e}: <a href="${u}">${u}</a></li>`).join('')}</ul>
<h2>Competencias</h2>${grupos.map(([g, hs]) => `<p><b>${g}:</b> ${hs.map((h) => h[0]).join(', ')}</p>`).join('')}<p><b>Arquitectura:</b> ${d.arquitectura.join(', ')}</p>
<h2>Formación académica</h2>${d.formacion.map((f) => `<h3>${f.titulo}</h3><p>${f.detalle}</p><p class="g">${f.lugar}, ${f.fechas}</p>`).join('')}
<h2>Idiomas</h2><p>${d.idiomas.map(([i, n]) => `${i} (${n.toLowerCase()})`).join(', ')}</p></html>`

const tmp = mkdtempSync(join(tmpdir(), 'cv-'))
const origen = join(tmp, 'cv.html')
writeFileSync(origen, html)
const salida = resolve('public/cv-andy-sanchez.pdf')
execFileSync(nav, ['--headless', '--disable-gpu', `--user-data-dir=${join(tmp, 'perfil')}`, '--no-pdf-header-footer', `--print-to-pdf=${salida}`, pathToFileURL(origen).href], { stdio: 'ignore' })
console.log(salida)
