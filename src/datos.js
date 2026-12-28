// Todos los textos del portafolio salen de aquí. Tras cambiarlos: npm run cv (regenera el PDF público).
export const persona = {
  nombre: 'Andy Sánchez González',
  marca: 'AndySG',
  cargo: 'Desarrollador de Software Senior y Arquitecto de Soluciones',
  resumen:
    'Desarrollador de software senior y arquitecto de soluciones, con más de 8 años creando sistemas empresariales, web y móviles para instituciones públicas y privadas.',
  correo: 'andysanchezgonzalez1996@gmail.com',
  telefono: '093 967 5882',
  telefonoEnlace: '+593939675882',
  whatsapp: '593989878402', // número de Código y Café
  ciudad: 'Guayaquil, Ecuador',
}

export const sobreMi = [
  ['Quién soy', [
    'Diseño, implemento y mantengo sistemas empresariales. Me especializo en arquitectura de aplicaciones, backend con Java y Spring, y aplicaciones web y móviles con Flutter y React, con publicaciones en Play Store y App Store.',
  ]],
  ['Qué hago', [
    'He construido ventanillas de atención ciudadana, gestión documental, gestión de cartera, coactivas, pagos en línea y ERP integrados mediante Web Services y flujos BPM.',
    'También lidero equipos de desarrollo: asigno y superviso tareas, capacito a nuevos integrantes, levanto requisitos y preparo los ambientes de desarrollo y producción.',
  ]],
]

export const formacion = [
  { titulo: 'Maestría en Sistemas de Información', detalle: 'Mención en Inteligencia de Negocios y Analítica de Datos Masivos', lugar: 'Universidad de Milagro', fechas: '2022 – 2023' },
  { titulo: 'Licenciado en Sistemas de Información', detalle: 'Facultad de Ingeniería Industrial', lugar: 'Universidad de Guayaquil', fechas: '2014 – 2018' },
]
export const idiomas = [['Español', 'Nativo'], ['Inglés', 'Técnico']]

// [nombre, categoría, logotipo en logos.js (vacío = iniciales)]
export const herramientas = [
  ['Java', 'Backend', 'java'], ['Spring', 'Backend', 'spring'], ['Hibernate', 'Backend', 'hibernate'],
  ['PrimeFaces', 'Web', 'primefaces'], ['React', 'Web', 'react'], ['Electron', 'Escritorio', 'electron'],
  ['Flutter', 'Móvil', 'flutter'], ['PostgreSQL', 'Datos', 'postgresql'], ['SQL Server', 'Datos', 'sqlserver'],
  ['Oracle DB', 'Datos', 'oracle'], ['Redis', 'Datos', 'redis'],
  ['Docker', 'DevOps', 'docker'], ['Jenkins', 'DevOps', 'jenkins'], ['Nginx', 'DevOps', 'nginx'],
  ['Apache', 'DevOps', 'apache'], ['Linux', 'DevOps', 'linux'], ['Rocky Linux', 'DevOps', 'rocky'], ['Git', 'DevOps', 'git'],
  ['Pentaho PDI', 'ETL', ''], ['Metabase', 'BI', 'metabase'], ['Power BI', 'BI', ''], ['JasperReports', 'Reportes', ''],
]
export const arquitectura = ['Microservicios', 'APIs REST', 'Patrones de diseño', 'BPM', 'Web Services']

// Sale en la web y en el CV. inicio y fin en [año, mes]; fin: null = actualidad
export const experiencia = [
  { cargo: 'Especialista en Apps Móviles y Despliegue', fechas: 'Enero 2026 – Actualidad', inicio: [2026, 1], fin: null,
    tareas: ['Desarrollo aplicaciones móviles como Soluwallet y Turismo 180.', 'Configuro servidores para el despliegue de las aplicaciones.'] },
  { cargo: 'Líder Técnico y Arquitecto de Software', fechas: 'Junio 2018 – Actualidad', inicio: [2018, 6], fin: null,
    tareas: ['Lidero el equipo de desarrollo, asignando y supervisando tareas y capacitando a nuevos integrantes.',
      'Diseño la arquitectura de sistemas empresariales y defino estándares y buenas prácticas de desarrollo.',
      'Desarrollo aplicaciones móviles con Flutter (Play Store y App Store) y plataformas web con React y PrimeFaces.',
      'Implemento integraciones vía Web Services y flujos BPM para soluciones ERP.',
      'Administro ambientes de desarrollo y producción con Docker, Jenkins, Nginx y Linux.'] },
  { cargo: 'Programador Backend Java', fechas: 'Abril 2017 – Mayo 2018', inicio: [2017, 4], fin: [2018, 5],
    tareas: ['Desarrollé y mantuve aplicaciones empresariales con Java y Spring Framework.', 'Participé en el modelado de bases de datos PostgreSQL y la optimización de consultas.'] },
  { cargo: 'Asistente de Sistemas y Soporte TI', fechas: 'Septiembre 2016 – Enero 2017', inicio: [2016, 9], fin: [2017, 1],
    tareas: ['Apoyé el desarrollo y mantenimiento de sistemas internos y el soporte técnico a usuarios.'] },
]

export const soluwallet = {
  nombre: 'Soluwallet',
  texto: 'Pases digitales para negocios: tarjetas de regalo, lealtad, cupones y entradas que se guardan en Google Wallet y Apple Wallet.',
  enlace: 'https://soluwallet.com/',
}
// [nombre, entidad, enlace, icono en public/iconos]; sin icono salen las iniciales
export const portales = [
  ['Plataforma de gestión de trámites digitales', 'GAD Municipal de Daule', 'https://enlinea.daule.gob.ec/', 'daule'],
  ['Portal de clientes', 'EMOV EP', 'https://webcliente.emov.gob.ec:8444/', 'emov'],
  ['Registro de la Propiedad en línea', 'gadbasenlinea.gob.ec', 'https://gadbasenlinea.gob.ec/', 'banos'],
  ['Plataforma de gestión de trámites digitales', 'GAD Ibarra', 'https://ventanilladigital.ibarra.gob.ec/', 'ibarra'],
  ['Trámites y servicios en línea', 'Registro de la Propiedad de Ibarra', 'https://enlinea.rpi.gob.ec/', 'rpi'],
  ['Trámites en línea', 'Registro de la Propiedad de Machala', 'https://tramite.rpmachala.gob.ec/', 'machala'],
  ['Plataforma de gestión de trámites digitales', 'GAD Municipal de Latacunga', 'https://lataenlinea.latacunga.gob.ec/', 'latacunga'],
  ['Quiz LOPDP', 'Preguntas sobre la Ley de Protección de Datos Personales del Ecuador', 'https://quiz-lopdp.onrender.com/'],
]
export const turismo = {
  nombre: 'Turismo 180',
  texto: 'Aplicación móvil de turismo hecha con React Native, con su propia API en Spring Boot.',
}
