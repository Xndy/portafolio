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
  ['Flutter', 'Móvil', 'flutter'], ['PostgreSQL', 'Datos', 'postgresql'], ['Redis', 'Datos', 'redis'],
  ['Docker', 'DevOps', 'docker'], ['Jenkins', 'DevOps', 'jenkins'], ['Nginx', 'DevOps', 'nginx'],
  ['Apache', 'DevOps', 'apache'], ['Linux', 'DevOps', 'linux'], ['Git', 'DevOps', 'git'],
  ['Metabase', 'BI', 'metabase'], ['Power BI', 'BI', ''], ['JasperReports', 'Reportes', ''],
]
export const arquitectura = ['Microservicios', 'APIs REST', 'Patrones de diseño', 'BPM', 'Web Services']

// Resumen de actividades para la web; el detalle por puesto (experiencia.tareas) solo sale en el CV.
export const actividades = [
  ['Liderazgo de equipos', 'Asigno y superviso tareas y capacito a nuevos integrantes.'],
  ['Arquitectura de software', 'Diseño la arquitectura de sistemas empresariales y defino estándares y buenas prácticas de desarrollo.'],
  ['Aplicaciones móviles', 'Desarrollo aplicaciones como Soluwallet y Turismo 180, y publico apps hechas con Flutter en Play Store y App Store.'],
  ['Sistemas web y empresariales', 'Desarrollo plataformas con React y PrimeFaces, y aplicaciones empresariales con Java y Spring.'],
  ['Integraciones', 'Conecto soluciones ERP mediante Web Services y flujos BPM.'],
  ['Servidores y despliegue', 'Configuro servidores y administro ambientes de desarrollo y producción con Docker, Jenkins, Nginx y Linux.'],
  ['Bases de datos', 'Participo en el modelado de bases de datos PostgreSQL y la optimización de consultas.'],
  ['Mantenimiento y soporte', 'He dado mantenimiento a sistemas internos y soporte técnico a usuarios.'],
]

// Solo para el CV en PDF
export const experiencia = [
  { cargo: 'Desarrollador Senior', fechas: 'Enero 2026 – Actualidad',
    tareas: ['Desarrollo aplicaciones móviles como Soluwallet y Turismo 180.', 'Configuro servidores para el despliegue de las aplicaciones.'] },
  { cargo: 'Desarrollador de Software', fechas: 'Junio 2018 – Actualidad',
    tareas: ['Lidero el equipo de desarrollo, asignando y supervisando tareas y capacitando a nuevos integrantes.',
      'Diseño la arquitectura de sistemas empresariales y defino estándares y buenas prácticas de desarrollo.',
      'Desarrollo aplicaciones móviles con Flutter (Play Store y App Store) y plataformas web con React y PrimeFaces.',
      'Implemento integraciones vía Web Services y flujos BPM para soluciones ERP.',
      'Administro ambientes de desarrollo y producción con Docker, Jenkins, Nginx y Linux.'] },
  { cargo: 'Desarrollador de Software', fechas: 'Abril 2017 – Mayo 2018',
    tareas: ['Desarrollé y mantuve aplicaciones empresariales con Java y Spring Framework.', 'Participé en el modelado de bases de datos PostgreSQL y la optimización de consultas.'] },
  { cargo: 'Asistente y Desarrollador de Sistemas', fechas: 'Septiembre 2016 – Enero 2017',
    tareas: ['Apoyé el desarrollo y mantenimiento de sistemas internos y el soporte técnico a usuarios.'] },
]

export const soluwallet = {
  nombre: 'Soluwallet',
  texto: 'Pases digitales para negocios: tarjetas de regalo, lealtad, cupones y entradas que se guardan en Google Wallet y Apple Wallet.',
  enlace: 'https://soluwallet.com/',
}
export const portales = [
  ['Ventanilla en línea', 'GAD Municipal de Daule', 'https://enlinea.daule.gob.ec/'],
  ['Portal de clientes', 'EMOV EP', 'https://webcliente.emov.gob.ec:8444/'],
  ['Registro de la Propiedad en línea', 'gadbasenlinea.gob.ec', 'https://gadbasenlinea.gob.ec/registro-propiedad/'],
  ['Ventanilla Digital', 'GAD Ibarra', 'https://ventanilladigital.ibarra.gob.ec/'],
  ['Trámites y servicios en línea', 'Registro de la Propiedad de Ibarra', 'https://enlinea.rpi.gob.ec/'],
  ['Trámites en línea', 'Registro de la Propiedad de Machala', 'https://tramite.rpmachala.gob.ec/'],
  ['Ventanilla en línea', 'GAD Municipal de Latacunga', 'https://lataenlinea.latacunga.gob.ec/'],
  ['Quiz LOPDP', 'Preguntas sobre la Ley de Protección de Datos Personales del Ecuador', 'https://quiz-lopdp.onrender.com/'],
]
export const turismo = {
  nombre: 'Turismo 180',
  texto: 'Aplicación móvil de turismo hecha con React Native, con su propia API en Spring Boot.',
}
