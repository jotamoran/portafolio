export default {
  lang: 'en',
  meta: {
    title: 'José Antonio Vázquez Morán, Tech Lead and full stack developer',
    description: 'I lead a development team and build systems with Python and Vue.js: internal portals, access control, AI automation and ERP integrations.'
  },
  skip: 'Skip to content',
  navLabel: 'Sections',
  nav: [
    { href: '#proyectos', text: 'Projects' },
    { href: '#experiencia', text: 'Experience' },
    { href: '#tecnologias', text: 'Technologies' },
    { href: '#contacto', text: 'Contact' }
  ],
  otherLang: { href: '/', text: 'Español', lang: 'es' },
  hero: {
    name: 'José Antonio Vázquez Morán',
    role: 'Tech Lead and full stack developer',
    text: 'I turn manual processes into systems people use every day. I work with Python and Vue.js, lead a development team and still write code.',
    place: 'Guadalajara, Mexico. Over 10 years in software development.',
    photoAlt: 'Portrait of José Antonio Vázquez Morán',
    cv: 'Download CV (in Spanish)'
  },
  labels: { problem: 'The problem', solution: 'What I did', result: 'In numbers', role: 'My role', stack: 'Technologies', flow: 'How it works' },
  projects: {
    title: 'Projects',
    intro: 'Internal systems I designed or modernized at Staria (formerly Grupo Tracsa), described without company data.'
  },
  hub: {
    title: 'Application hub',
    summary: 'One portal for the Operations and Logistics tools: parcel shipping, quotes, consignments, replenishment (LPA) and project tracking.',
    problem: 'Bringing the tools of several areas into one place, with fine control over what each person can see and do.',
    solution: 'A FastAPI backend and a Vue 3 frontend where every system is a module. People sign in through LDAP, and the permissions module decides everything they can see or do.',
    role: 'Architecture and most of the development. A developer on my team contributed to shipping and LPA.',
    stack: 'Python, FastAPI, SQLAlchemy, MySQL, Vue 3, Pinia, Vuetify, Docker and GitLab CI/CD.',
    modulesTitle: 'What it includes',
    modules: [
      { title: 'Parcel shipping', text: 'Quotes, shipment records, tracking and proof of delivery, from the web and the app.' },
      { title: 'Consignments', text: 'Receives consumption reports by email, matches each customer material to its part number, prepares the sale and proposes the restock. A person approves every operation.' },
      { title: 'Replenishment (LPA)', text: 'Every day it takes each region’s inventory and backordered documents (VDR) from the AS/400, sends the reports and checks them part by part against the supplier’s automatic order to point out what still has to be ordered. Schedules, regions, non-working days, exceptions and runs are managed from the web or the app, with a change log.' },
      { title: 'Project tracking', text: 'Progress, owners and team performance, with imports from Jira.' }
    ]
  },
  permissions: {
    title: 'Try the permissions module',
    intro: 'The rest of the hub depends on it. Change the role or grant a direct permission and watch the database, the API and the screen respond.',
    note: 'A reduced version with sample data. It follows the same rules as the real module.',
    roleLegend: 'Person’s role',
    directLegend: 'Direct permissions, on top of the role',
    byRole: 'Already granted by the role',
    all: 'The superuser has them all',
    roles: { almacen: 'Warehouse', compras: 'Purchasing', super: 'Superuser' },
    perms: {
      envios: 'Shipments', 'envios.crear': 'Create shipment', 'envios.autorizar': 'Approve shipment',
      cotizaciones: 'Quotes', 'cotizaciones.crear': 'Request quote',
      usuarios: 'Users', 'usuarios.editar': 'Edit user'
    },
    db: { title: 'Database', text: 'Which record grants each permission', role: 'by role', direct: 'direct', parent: 'added automatically', super: 'superuser', empty: 'No permissions granted.' },
    api: { title: 'API', text: 'How each request is answered', ok: 'allowed', no: 'rejected' },
    ui: { title: 'Screen', text: 'Which menus and buttons appear', empty: 'This person cannot see any system.' },
    details: [
      { title: 'In the database', text: 'Users, roles, systems and permissions live in separate tables. A permission can be a menu, submenu, option, action or endpoint, arranged as a tree. It is granted by role or directly to a person, and can be flagged for every role or for the mobile app.' },
      { title: 'In the backend', text: 'A FastAPI dependency checks every route by permission key, or by endpoint and method, even when the button is hidden. Saving adds any missing parent permissions and rejects trees with cycles.' },
      { title: 'In the frontend', text: 'The menu is built from the API response. The router guard checks session, system and permissions before opening a view, and buttons read the same store. Administrators manage all of it from the screen.' }
    ]
  },
  mobile: {
    title: 'The hub’s mobile app',
    text: 'Parcels are shipped and delivered away from a computer, so I built an Android app in Flutter that uses the same API and the same permissions as the web.',
    items: [
      'QR code scanning to ship and deliver',
      'Proof of delivery with photo and location',
      'Fingerprint or face sign-in, with the session in secure storage',
      'A menu sent by the backend, so each person sees only their own tools'
    ],
    stack: 'Flutter, Riverpod, go_router and Dio.',
    preview: {
      alt: 'Illustration of two app screens: a person’s list of shipments and a delivery confirmation',
      note: 'Illustration with sample data.',
      list: { title: 'My shipments', rows: [['Shipment 1042', 'To be shipped'], ['Shipment 1039', 'On its way'], ['Shipment 1035', 'Delivered']], action: 'Scan QR code' },
      delivery: { title: 'Confirm delivery', code: 'Shipment 1039', checks: ['Code scanned', 'Photo added', 'Location saved'], action: 'Confirm' }
    }
  },
  moreTitle: 'More projects at Staria',
  cases: [
    {
      title: 'AI invoice processing',
      problem: 'Supplier invoices arrived by email as PDFs, each in its own format, and were typed in by hand.',
      solution: 'A service that watches the mailbox, extracts the data into a fixed schema, validates it and leaves it ready for the ERP. It filters personal data before calling the model, and applies supplier-specific corrections where the model tended to fail.',
      result: 'Hundreds of invoices a month, from dozens of suppliers with different formats.',
      role: 'Full design and development.',
      stack: 'Python, FastAPI, OpenAI API, PyMuPDF, MySQL, AWS S3 and Docker.',
      flow: ['Email arrives', 'PDF is read', 'AI extracts the data', 'Data is validated', 'ERP reads it']
    },
    {
      title: 'AI quoting tool',
      problem: 'Price and availability for each part can only be looked up on each supplier’s portal.',
      solution: 'A chat gathers the missing details and a robot checks price and availability on the portal. Every job is saved before it is accepted, so a restart does not lose quotes.',
      role: 'Architecture, chat and first supplier. The design let someone else on the team add the second.',
      stack: 'Python, FastAPI, OpenAI API, Playwright, Vue 3 and Docker.',
      flow: ['Salesperson writes', 'Chat completes the details', 'Robot checks the portal', 'Quote comes back']
    },
    {
      title: 'Payment reconciliation',
      short: 'Crosses four sources and uses AI only when rules are not enough.',
      problem: 'The data that links a payment to its invoices is spread across a portal, a database, emails and folders.',
      solution: 'Daily processes that cross four sources and match payments to invoices. When rules cannot read a receipt, an AI model does, and its data is accepted only if the amount, date and account appear in the original document. They also generate the PDFs required by VUCEM, Mexico’s foreign trade platform, and report any failure.',
      role: 'Full design and development.',
      stack: 'Python, FastAPI, OpenAI API, SQL Server, IMAP with OAuth2 and AWS S3.'
    },
    {
      title: 'File converter for VUCEM',
      short: 'A Windows application that prepares PDFs for foreign trade.',
      problem: 'Mexico’s foreign trade platform only takes PDFs that meet very precise requirements: up to 3 MB, 300 dpi, grayscale, and no passwords, forms or blank pages.',
      solution: 'A Windows application where people drop images or PDFs, up to ten at a time, and get files ready to upload. If a document is too large, it splits it into parts. It is a single file that runs without installing, and it tells users when there is a new version. The same conversion is available as an API for internal systems.',
      role: 'Full design and development.',
      stack: 'Python, Tkinter, PyMuPDF, pikepdf, OpenCV, Ghostscript, FastAPI and GitHub Actions.',
      flow: ['Files are dropped in', 'They are cleaned', 'Set to 300 dpi, grayscale', 'They are compressed', 'They are validated']
    },
    {
      title: 'Shipment invoices for customs',
      short: 'A robot that gathers and sends invoices when the notice arrives.',
      problem: 'For every shipment to the border, someone had to gather its invoices and send them to the customs broker at night, outside working hours.',
      solution: 'A robot that waits for the shipment notice, finds the report on the AS/400, extracts the invoices, generates the files and sends a single email. It keeps a record so nothing is sent twice, and when it meets something it does not recognize it stops and reports it.',
      role: 'Full design and development, based on the analyst’s manual process.',
      stack: 'Python, AS/400 (IBM DB2), IMAP with OAuth2, AWS S3, pytest and Docker.',
      flow: ['Notice arrives', 'Report is found', 'Invoices are extracted', 'Files are generated', 'Email is sent']
    },
    {
      title: 'Automatic data entry on the AS/400',
      problem: 'Analysts typed every order part by part into the AS/400 terminal, which has no bulk upload.',
      solution: 'The analyst emails a template and a robot enters the order in the terminal, screen by screen, as a person would. It validates everything before starting, rejects duplicates, works only during business hours and replies with what it entered or with the error.',
      role: 'Full design and development of the data entry robot.',
      stack: 'Python, AS/400 (5250 terminal), IMAP, MySQL, pytest and Docker.',
      flow: ['Template arrives', 'It is validated', 'Order is opened', 'Parts are entered', 'Analyst is notified']
    },
    {
      title: 'From Laravel 10 to Laravel 13',
      short: 'Step-by-step modernization of a system that records thousands of invoices a month.',
      problem: 'I inherited an invoicing system already in production, built on Laravel 10 with a lot of legacy code.',
      solution: 'I moved it in stages to Laravel 13, Livewire 4 and Tailwind 4, and its scheduled tasks to a Python service. A change that breaks the automated tests cannot be merged.',
      result: 'A system that records thousands of invoices a month, with more than 600 automated tests.',
      role: 'Responsible for the modernization and for running it.',
      stack: 'PHP, Laravel, Livewire, Python, MySQL, Docker and GitLab CI/CD.'
    },
    {
      title: 'Infrastructure and automation',
      short: 'Servers, deployments, backups and scheduled jobs.',
      problem: 'A small team maintains many services and cannot watch them by hand.',
      solution: 'Linux and Windows servers with Docker, deployments from GitLab, daily backups to S3 with a tested restore, and scheduled jobs that connect portals, SQL Server and AS/400. Also a customs declarations API for Dynamics 365, currently in testing.',
      role: 'Administration, automation and documentation.',
      stack: 'Docker, GitLab CI/CD, Traefik, NGINX, AWS S3, Python, SQL Server and IBM DB2.'
    }
  ],
  experience: {
    title: 'Experience',
    items: [
      { when: '2025 to today', where: 'Staria (formerly Grupo Tracsa)', what: 'Tech Lead, process projects supervisor', text: 'I lead a development team: I assign work, review deliverables and define the architecture. I also work with the operations teams and write code.' },
      { when: '2022 to 2025', where: 'Universidad de Guadalajara', what: 'Operations lead and full stack developer', text: 'Web systems for the savings fund, the pension fund, and incident and absence tracking, with PostgreSQL, Oracle and MySQL.' },
      { when: '2021 to 2022', where: 'Radec Autopartes', what: 'Project lead and full stack developer', text: 'Led a development team. Integrated SAP and Selling with two-way synchronization.' },
      { when: '2018 to 2021', where: 'Radec Autopartes', what: 'Developer', text: 'Online quoting, warehouse transfers, returns and mobile proof of delivery.' },
      { when: '2016 to 2018', where: 'Mayoreo Ferretero Atlas', what: 'IT systems assistant', text: 'Internal systems with PHP, JavaScript and Java, plus user support.' }
    ],
    study: 'Bachelor’s Degree in Computer Systems Engineering, TecNM Campus Tapachula. English B2.'
  },
  personal: {
    title: 'Personal projects',
    items: [
      { title: 'Quinielas JR', text: 'An installable web app for football predictions. Scores update on their own every two minutes, and access rules live in the database.', stack: 'Vue 3, Supabase and Cloudflare.', link: { href: 'https://quinielas-jr.pages.dev', text: 'Open Quinielas JR' } },
      { title: 'Conquián', text: 'A card game for Android, in development. It has an opponent with several levels and a rules engine kept apart from the interface.', stack: 'Flutter and Dart.' }
    ]
  },
  tech: {
    title: 'Technologies',
    groups: [
      { title: 'What I use every day', items: 'Python, FastAPI, SQLAlchemy, JavaScript, Vue 3, Pinia, Vite, Docker, GitLab CI/CD, SQL Server and MySQL.', main: true },
      { title: 'Data', items: 'PostgreSQL, Oracle, IBM DB2 and pandas.' },
      { title: 'AI and integrations', items: 'OpenAI API, Playwright, Selenium, Dynamics 365, SAP, AS/400, LDAP, OAuth2 and JWT.' },
      { title: 'Also taken to production', items: 'Laravel, Livewire, Spring Boot, NGINX, Traefik and AWS S3.' }
    ]
  },
  contact: {
    title: 'Let’s talk',
    text: 'I’m interested in technical leadership and full stack roles. Reach me by email or on LinkedIn.',
    email: 'Send an email'
  }
}
