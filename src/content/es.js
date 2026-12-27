export default {
  lang: 'es',
  meta: {
    title: 'José Antonio Vázquez Morán, Tech Lead y desarrollador full stack',
    description: 'Lidero un equipo de desarrollo y construyo sistemas con Python y Vue.js: portales internos, permisos, automatización con IA e integraciones con ERP.'
  },
  skip: 'Ir al contenido',
  navLabel: 'Secciones',
  nav: [
    { href: '#proyectos', text: 'Proyectos' },
    { href: '#experiencia', text: 'Experiencia' },
    { href: '#tecnologias', text: 'Tecnologías' },
    { href: '#contacto', text: 'Contacto' }
  ],
  otherLang: { href: '/en/', text: 'English', lang: 'en' },
  hero: {
    name: 'José Antonio Vázquez Morán',
    role: 'Tech Lead y desarrollador full stack',
    text: 'Convierto procesos manuales en sistemas que la gente usa a diario. Trabajo con Python y Vue.js, lidero un equipo de desarrollo y sigo escribiendo código.',
    place: 'Guadalajara, México. Más de 10 años en desarrollo.',
    photoAlt: 'Retrato de José Antonio Vázquez Morán',
    cv: 'Descargar CV'
  },
  labels: { problem: 'El problema', solution: 'Lo que hice', result: 'En cifras', role: 'Mi papel', stack: 'Tecnologías', flow: 'Cómo funciona' },
  projects: {
    title: 'Proyectos',
    intro: 'Sistemas internos que diseñé o modernicé en Staria (antes Grupo Tracsa). Los describo sin datos de la empresa.'
  },
  hub: {
    title: 'Hub de aplicaciones',
    summary: 'Un solo portal para las herramientas de Operaciones y Logística: envíos por paquetería, cotizaciones, consignaciones, reabastecimiento (LPA) y seguimiento de proyectos.',
    problem: 'Reunir en un solo lugar las herramientas de varias áreas y controlar con detalle qué puede ver y hacer cada persona.',
    solution: 'Un backend en FastAPI y un frontend en Vue 3 donde cada sistema es un módulo. El acceso entra por LDAP y todo lo que una persona ve o hace lo decide el módulo de permisos.',
    role: 'Arquitectura y la mayor parte del desarrollo. Un desarrollador de mi equipo participó en envíos y LPA.',
    stack: 'Python, FastAPI, SQLAlchemy, MySQL, Vue 3, Pinia, Vuetify, Docker y GitLab CI/CD.',
    modulesTitle: 'Qué incluye',
    modules: [
      { title: 'Envíos por paquetería', text: 'Cotización, folios, rastreo y evidencias de entrega, desde la web y desde la app.' },
      { title: 'Consignaciones', text: 'Recibe los consumos por correo, relaciona cada material del cliente con su número de parte, prepara la venta y propone el resurtido. Una persona aprueba cada operación.' },
      { title: 'Reabastecimiento (LPA)', text: 'Cada día toma del AS/400 el inventario y los documentos pendientes de surtir (VDR) de cada región, envía los reportes y los cruza pieza por pieza contra la orden automática del proveedor para señalar qué falta pedir. Horarios, regiones, días inhábiles, excepciones y ejecuciones se administran desde la web o la app, con bitácora de cambios.' },
      { title: 'Seguimiento de proyectos', text: 'Avance, responsables y rendimiento del equipo, con importación desde Jira.' }
    ]
  },
  permissions: {
    title: 'Prueba el módulo de permisos',
    intro: 'Es la pieza de la que depende el resto del hub. Cambia el rol o da un permiso directo y mira cómo responden la base de datos, la API y la pantalla.',
    note: 'Versión reducida con datos de ejemplo. Sigue las mismas reglas que el módulo real.',
    roleLegend: 'Rol de la persona',
    directLegend: 'Permisos directos, además del rol',
    byRole: 'Ya lo da el rol',
    all: 'El superusuario tiene todos',
    roles: { almacen: 'Almacén', compras: 'Compras', super: 'Superusuario' },
    perms: {
      envios: 'Envíos', 'envios.crear': 'Crear envío', 'envios.autorizar': 'Autorizar envío',
      cotizaciones: 'Cotizaciones', 'cotizaciones.crear': 'Pedir cotización',
      usuarios: 'Usuarios', 'usuarios.editar': 'Editar usuario'
    },
    db: { title: 'Base de datos', text: 'Qué registro concede cada permiso', role: 'por rol', direct: 'directo', parent: 'agregado automático', super: 'superusuario', empty: 'Sin permisos concedidos.' },
    api: { title: 'API', text: 'Qué responde cada petición', ok: 'permitida', no: 'rechazada' },
    ui: { title: 'Pantalla', text: 'Qué menús y botones aparecen', empty: 'Esta persona no ve ningún sistema.' },
    details: [
      { title: 'En la base de datos', text: 'Usuarios, roles, sistemas y permisos en tablas separadas. Un permiso puede ser menú, submenú, opción, acción o endpoint, y se organiza en árbol. Se concede por rol o directo a una persona, y puede marcarse para todos los roles o para la app móvil.' },
      { title: 'En el backend', text: 'Una dependencia de FastAPI valida cada ruta por la clave del permiso o por su endpoint y método, aunque el botón esté oculto. Al guardar se agregan los permisos padre que falten y se rechazan los árboles con ciclos.' },
      { title: 'En el frontend', text: 'El menú se arma con lo que devuelve la API. El guard del router revisa sesión, sistema y permisos antes de abrir una vista, y los botones consultan el mismo store. Los administradores lo gestionan todo desde pantalla.' }
    ]
  },
  mobile: {
    title: 'La app móvil del hub',
    text: 'Los envíos se embarcan y se entregan lejos de una computadora. Por eso hice una app para Android en Flutter que usa la misma API y los mismos permisos que la web.',
    items: [
      'Escaneo de códigos QR para embarcar y entregar',
      'Evidencia de entrega con foto y ubicación',
      'Acceso con huella o rostro, y sesión en almacenamiento seguro',
      'Menú que llega del backend: cada persona ve solo lo suyo'
    ],
    stack: 'Flutter, Riverpod, go_router y Dio.',
    preview: {
      alt: 'Ilustración de dos pantallas de la app: la lista de envíos de una persona y la confirmación de una entrega',
      note: 'Ilustración con datos de ejemplo.',
      list: { title: 'Mis envíos', rows: [['Envío 1042', 'Por embarcar'], ['Envío 1039', 'En camino'], ['Envío 1035', 'Entregado']], action: 'Escanear QR' },
      delivery: { title: 'Confirmar entrega', code: 'Envío 1039', checks: ['Código leído', 'Foto agregada', 'Ubicación registrada'], action: 'Confirmar' }
    }
  },
  moreTitle: 'Más proyectos en Staria',
  cases: [
    {
      title: 'Lectura de facturas con IA',
      problem: 'Las facturas de proveedores llegaban por correo en PDF, cada una con su formato, y se capturaban a mano.',
      solution: 'Un servicio que revisa el buzón, extrae los datos con un esquema fijo, los valida y los deja listos para el ERP. Antes de llamar al modelo filtra datos personales, y aplica correcciones por proveedor donde el modelo solía fallar.',
      result: 'Cientos de facturas al mes, de decenas de proveedores con formatos distintos.',
      role: 'Diseño y desarrollo completo.',
      stack: 'Python, FastAPI, API de OpenAI, PyMuPDF, MySQL, AWS S3 y Docker.',
      flow: ['Llega el correo', 'Se lee el PDF', 'La IA extrae los datos', 'Se validan', 'El ERP los consulta']
    },
    {
      title: 'Cotizador con IA',
      problem: 'El precio y la disponibilidad de cada pieza solo se consultan en el portal de cada proveedor.',
      solution: 'Un chat reúne los datos que faltan y un robot consulta precio y disponibilidad en el portal. Cada trabajo se guarda antes de aceptarse, así que un reinicio no pierde cotizaciones.',
      role: 'Arquitectura, chat y primer proveedor. El diseño permitió que otra persona del equipo sumara el segundo.',
      stack: 'Python, FastAPI, API de OpenAI, Playwright, Vue 3 y Docker.',
      flow: ['El vendedor escribe', 'El chat completa los datos', 'El robot consulta el portal', 'Vuelve la cotización']
    },
    {
      title: 'Conciliación de pagos',
      short: 'Cruza cuatro fuentes y usa IA solo cuando las reglas no bastan.',
      problem: 'Los datos para relacionar un pago con sus facturas están repartidos entre un portal, una base de datos, correos y carpetas.',
      solution: 'Procesos diarios que cruzan cuatro fuentes y relacionan pagos con facturas. Si un comprobante no se puede leer con reglas, lo lee un modelo de IA, y sus datos solo se aceptan cuando el importe, la fecha y la cuenta aparecen en el documento original. También generan los PDF que pide la ventanilla única de comercio exterior (VUCEM) y avisan si algo falla.',
      role: 'Diseño y desarrollo completo.',
      stack: 'Python, FastAPI, API de OpenAI, SQL Server, IMAP con OAuth2 y AWS S3.'
    },
    {
      title: 'Convertidor de archivos para VUCEM',
      short: 'Aplicación de Windows que deja los PDF listos para comercio exterior.',
      problem: 'La ventanilla única de comercio exterior solo recibe PDF con requisitos muy precisos: hasta 3 MB, 300 dpi, escala de grises, y sin contraseñas, formularios ni páginas en blanco.',
      solution: 'Una aplicación para Windows donde se arrastran imágenes o PDF, hasta diez a la vez, y salen listos para subirse. Si un documento pesa demasiado, lo divide en partes. Es un solo archivo que se abre sin instalar, y avisa cuando hay una versión nueva. La misma conversión está disponible como API para los sistemas internos.',
      role: 'Diseño y desarrollo completo.',
      stack: 'Python, Tkinter, PyMuPDF, pikepdf, OpenCV, Ghostscript, FastAPI y GitHub Actions.',
      flow: ['Se arrastran los archivos', 'Se limpian', 'Pasan a 300 dpi y grises', 'Se comprimen', 'Se validan']
    },
    {
      title: 'Facturas de embarque para la aduana',
      short: 'Un robot que reúne y envía las facturas cuando llega el aviso.',
      problem: 'Con cada embarque hacia la frontera había que reunir sus facturas y mandarlas al agente aduanal de noche, fuera del horario de trabajo.',
      solution: 'Un robot que espera el aviso del embarque, encuentra el reporte en el AS/400, extrae las facturas, genera los archivos y manda un solo correo. Lleva registro para no enviar dos veces, y si aparece algo que no reconoce se detiene y avisa.',
      role: 'Diseño y desarrollo completo, a partir del proceso que hacía el analista.',
      stack: 'Python, AS/400 (IBM DB2), IMAP con OAuth2, AWS S3, pytest y Docker.',
      flow: ['Llega el aviso', 'Se busca el reporte', 'Se extraen las facturas', 'Se generan los archivos', 'Se envía el correo']
    },
    {
      title: 'Captura automática en el AS/400',
      problem: 'Los analistas tecleaban pieza por pieza cada orden en la terminal del AS/400, que no ofrece una carga masiva.',
      solution: 'El analista manda un correo con su plantilla y un robot captura la orden en la terminal, pantalla por pantalla, como lo haría una persona. Valida todo antes de empezar, rechaza duplicados, trabaja solo en horario hábil y responde con lo que capturó o con el error.',
      role: 'Diseño y desarrollo completo del robot de captura.',
      stack: 'Python, AS/400 (terminal 5250), IMAP, MySQL, pytest y Docker.',
      flow: ['Llega la plantilla', 'Se valida', 'Se abre la orden', 'Se capturan las piezas', 'Se avisa al analista']
    },
    {
      title: 'De Laravel 10 a Laravel 13',
      short: 'Modernización por etapas de un sistema que registra miles de facturas al mes.',
      problem: 'Heredé un sistema de facturas en producción, hecho en Laravel 10 y con mucho código antiguo.',
      solution: 'Lo llevé por etapas a Laravel 13, Livewire 4 y Tailwind 4, y pasé sus tareas programadas a un servicio en Python. Un cambio que rompe las pruebas automáticas no se puede fusionar.',
      result: 'Un sistema que registra miles de facturas al mes, con más de 600 pruebas automáticas.',
      role: 'Responsable de la modernización y de la operación.',
      stack: 'PHP, Laravel, Livewire, Python, MySQL, Docker y GitLab CI/CD.'
    },
    {
      title: 'Automatización e infraestructura',
      short: 'Servidores, despliegues, respaldos y tareas programadas.',
      problem: 'Un equipo pequeño mantiene muchos servicios, y no puede vigilarlos a mano.',
      solution: 'Servidores Linux y Windows con Docker, despliegues desde GitLab, respaldos diarios a S3 con restauración probada, y tareas programadas que integran portales, SQL Server y AS/400. También una API de pedimentos para Dynamics 365, hoy en pruebas.',
      role: 'Administración, automatización y documentación.',
      stack: 'Docker, GitLab CI/CD, Traefik, NGINX, AWS S3, Python, SQL Server e IBM DB2.'
    }
  ],
  experience: {
    title: 'Experiencia',
    items: [
      { when: '2025 a hoy', where: 'Staria (antes Grupo Tracsa)', what: 'Tech Lead, supervisor de proyectos de procesos', text: 'Lidero un equipo de desarrollo: reparto el trabajo, reviso entregas y defino la arquitectura. También trato con las áreas de operación y escribo código.' },
      { when: '2022 a 2025', where: 'Universidad de Guadalajara', what: 'Jefe operativo y desarrollador full stack', text: 'Sistemas web para el fondo de ahorro, el fondo de pensiones y el control de incidencias y ausentismos, con PostgreSQL, Oracle y MySQL.' },
      { when: '2021 a 2022', where: 'Radec Autopartes', what: 'Líder de proyecto y desarrollador full stack', text: 'Equipo de desarrollo a cargo. Integré SAP y Selling con sincronización en ambos sentidos.' },
      { when: '2018 a 2021', where: 'Radec Autopartes', what: 'Desarrollador', text: 'Cotizador en línea, transferencias entre almacenes, devoluciones y evidencias de entrega desde el celular.' },
      { when: '2016 a 2018', where: 'Mayoreo Ferretero Atlas', what: 'Auxiliar de sistemas', text: 'Sistemas internos con PHP, JavaScript y Java, y soporte a usuarios.' }
    ],
    study: 'Ingeniería en Sistemas Computacionales, TecNM Campus Tapachula. Inglés B2.'
  },
  personal: {
    title: 'Proyectos personales',
    items: [
      { title: 'Quinielas JR', text: 'Aplicación web instalable para pronósticos de fútbol. Los marcadores se actualizan solos cada dos minutos y las reglas de acceso viven en la base de datos.', stack: 'Vue 3, Supabase y Cloudflare.', link: { href: 'https://quinielas-jr.pages.dev', text: 'Abrir Quinielas JR' } },
      { title: 'Conquián', text: 'Juego de cartas para Android, en desarrollo. Tiene un rival con varios niveles y un motor de reglas separado de la pantalla.', stack: 'Flutter y Dart.' }
    ]
  },
  tech: {
    title: 'Tecnologías',
    groups: [
      { title: 'Con lo que trabajo a diario', items: 'Python, FastAPI, SQLAlchemy, JavaScript, Vue 3, Pinia, Vite, Docker, GitLab CI/CD, SQL Server y MySQL.', main: true },
      { title: 'Datos', items: 'PostgreSQL, Oracle, IBM DB2 y pandas.' },
      { title: 'IA e integraciones', items: 'API de OpenAI, Playwright, Selenium, Dynamics 365, SAP, AS/400, LDAP, OAuth2 y JWT.' },
      { title: 'También he llevado a producción', items: 'Laravel, Livewire, Spring Boot, NGINX, Traefik y AWS S3.' }
    ]
  },
  contact: {
    title: 'Hablemos',
    text: 'Me interesan puestos de liderazgo técnico y desarrollo full stack. Escríbeme por correo o LinkedIn.',
    email: 'Escribir un correo'
  }
}
