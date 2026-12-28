export type Lang = "es" | "en";

export const translations = {
  es: {
    nav: {
      services: "Servicios",
      projects: "Proyectos",
      lab: "Lab",
      about: "Sobre mí",
      contact: "Contacto",
      cta: "Hablemos",
    },
    hero: {
      badge: "Disponible para proyectos",
      title: "Menos trabajo a mano en tu negocio",
      subtitle:
        "Automatizo reservas, pedidos y avisos, y los conecto con la web y las herramientas que ya usas.",
      cta: "Cuéntame tu proyecto",
      ctaSecondary: "Ver proyectos",
      chat: [
        { role: "client", text: "Los pedidos me llegan por correo y los paso al stock a mano." },
        { role: "jonathan", text: "Puedo conectar la tienda con el stock y mandar el correo solo cuando el pedido cambia." },
        { role: "client", text: "¿Y si se cancela?" },
        { role: "jonathan", text: "El stock se repone y el cliente recibe el correo. Lo probamos con un pedido de prueba." },
      ],
    },
    services: {
      label: "Servicios",
      title: "Lo que construyo",
      items: [
        {
          title: "Automatizaciones e integraciones",
          subtitle: "Conecto las herramientas que ya usas",
          description:
            "Nadie tiene que copiar a mano la reserva, el pedido o el informe. El aviso sale por correo, por Telegram o por la herramienta que ya tengas.",
          detail: "Trabajo sobre la plataforma que ya tienes.",
        },
        {
          title: "Sistemas a medida",
          subtitle: "Agenda, clientes y paneles propios",
          description:
            "Cuando ninguna herramienta encaja, escribo la tuya. Puede ser la agenda online, la ficha de clientes, un panel interno o una API.",
          detail: "Lleva su base de datos y las reglas de este negocio.",
        },
        {
          title: "Webs",
          subtitle: "El formulario entra en tu sistema",
          description:
            "La web presenta el negocio, recoge el formulario y lo pasa a lo que ya usas. El SEO técnico sale en el primer despliegue.",
          detail: "La entrego publicada. El diseño es claro y se puede usar.",
        },
      ],
    },
    about: {
      label: "Sobre mí",
      title: "Jonathan Neto",
      paragraphs: [
        "Estoy terminando el grado superior de Desarrollo de Aplicaciones Multiplataforma y trabajo por mi cuenta.",
        "Construyo automatizaciones, sistemas y webs. Lo entrego publicado, y hace la tarea que me contaste.",
        "Si el proyecto está claro, empiezo. Si no lo está, lo dejamos cerrado en la primera conversación.",
        "Si no puedo hacerlo, te lo digo antes de cobrar.",
      ],
      location: "España",
      stack: [
        { label: "Lenguajes", value: "Python · JavaScript · TypeScript · SQL" },
        { label: "Web", value: "Next.js · Astro · React · FastAPI" },
        { label: "Automatización", value: "n8n · Webhooks · Cron" },
        { label: "Infra", value: "Docker · Railway · Cloudflare · Fly.io" },
        { label: "Herramientas", value: "Git · PostgreSQL · Supabase · SQLite" },
      ],
    },
    projects: {
      label: "Proyectos",
      title: "Cosas que he construido",
      code: "Código",
      liveDemo: "Ver sitio",
      count: "trabajos",
      items: [
        {
          title: "Absoluto Reformas",
          subtitle: "Imagen nueva y web corporativa",
          kind: "Web",
          description:
            "Sustituí una plantilla genérica por una web a medida. El formulario de presupuesto lleva el contexto de una página a la siguiente. Tiene galería de antes y después, y la imagen del negocio es nueva.",
          status: "En producción",
          detail:
            "Lleva datos estructurados con Schema.org, sitemap y metadatos en cada página. Google Search Console la tiene indexada.",
        },
        {
          title: "Convenios al día",
          subtitle: "Avisos de convenios colectivos del BOE y el BOCM",
          kind: "Automatización",
          description:
            "Cada mañana revisa el BOE y el BOCM y avisa por Telegram cuando sale algo de los convenios que sigues: tablas salariales, revisiones, prórrogas o un convenio nuevo. Si no sale nada, no escribe.",
          status: "En producción",
          detail:
            "Funciona con datos abiertos: la API del BOE y el RSS del BOCM. Saca el tipo de publicación del título y está probado con dos años de BOE. No usa claves de pago. Licencia MIT.",
        },
        {
          title: "The Usual",
          subtitle: "Tarjetas de sellos digitales en tu servidor",
          kind: "Sistema",
          description:
            "El cliente se da de alta con un QR, el personal escanea su tarjeta y el sello aparece en su móvil al momento. No hay app que instalar. No hay cuota mensual. Los datos de los clientes se quedan en tu servidor.",
          status: "Código abierto",
          detail:
            "Pensado para quien no es de ordenadores: el panel es un buscador y un botón grande. El pase de Google Wallet es opcional, se instala con Docker y tiene licencia AGPL-3.0.",
        },
        {
          title: "Loyalty Wallet",
          subtitle: "Tarjeta de fidelidad en Apple Wallet y Google Wallet",
          kind: "Sistema",
          description:
            "El cliente añade la tarjeta a Apple Wallet o a Google Wallet y el sello entra en el móvil. No instala una app.",
          status: "Completado",
          detail:
            "En iOS el aviso sale por APNs sobre HTTP/2. En Android sale por la API de Google Wallet. El panel de administración se instala como PWA y lleva clientes, sellos, caducidad VIP y recordatorios por correo.",
        },
        {
          title: "ThreadBot",
          subtitle: "Asistente para una tienda de ropa",
          kind: "IA",
          description:
            "Chatbot para una tienda de ropa. Enseña el catálogo, anota el pedido y consulta el stock. Si el pedido cambia, n8n manda el correo.",
          status: "Completado",
          detail:
            "El bot lee el catálogo actual y el estado de cada pedido.",
        },
        {
          title: "Portfolio Artista Digital",
          subtitle: "Web para un ilustrador de personajes",
          kind: "Web",
          description:
            "El visitante filtra las piezas y puede ocultar las que no quiere ver. En el escritorio, la imagen se abre en grande.",
          status: "Completado",
          detail:
            "Sitio estático con Astro, publicado en Vercel. Fondo oscuro.",
        },
        {
          title: "Client Portal",
          subtitle: "Alta de clientes nuevos",
          kind: "Sistema",
          description:
            "Cada cliente sigue su alta en un espacio propio y solo ve sus datos.",
          status: "En producción",
          detail:
            "Supabase limita las filas con Row Level Security. Cambiar la URL no enseña los datos de otro cliente.",
        },
      ],
    },
    lab: {
      title: "Lab",
      intro: "Herramientas que hago para mí y dejo abiertas. Las usa quien programa.",
      code: "Código",
      business: "¿Buscas algo para tu negocio? Eso está en",
      businessLink: "Proyectos",
      items: [
        {
          title: "Static Terminal",
          tagline: "Terminal para macOS con las pestañas en una lista lateral.",
          text: [
            "Con Claude Code en una pestaña, Codex en otra y tres proyectos abiertos, la fila de arriba se queda sin sitio y los nombres dejan de leerse.",
            "Aquí las pestañas van en una lista a la izquierda, con el logo del agente que está corriendo en cada una. Puedes ponerles nombre, color y etiquetas, y se guardan al cerrar.",
          ],
          download: "Descargar para macOS",
          note: "Solo Apple Silicon. Aún no está firmada con Apple, así que la primera vez hay que darle permiso a mano:",
          noteLink: "cómo se hace",
          imageAlt: "Static Terminal con las pestañas en una barra lateral, cada una con su logo, color y etiquetas",
        },
      ],
    },
    process: {
      label: "Cómo trabajo",
      title: "Cómo es un proyecto",
      steps: [
        {
          num: "01",
          title: "Me cuentas el problema",
          body: "Un mensaje o una llamada corta basta. Con el problema y el resultado que buscas te digo si lo puedo hacer y cómo.",
        },
        {
          num: "02",
          title: "Te mando el alcance y el precio",
          body: "Primero miro qué hay que construir. Después te mando la propuesta con el precio. La cifra sale del alcance.",
        },
        {
          num: "03",
          title: "Lo construyo y lo ves en el portal",
          body: "Entras en tu portal de cliente y ves la fase actual y lo que viene después.",
        },
        {
          num: "04",
          title: "Te lo entrego publicado",
          body: "Queda desplegado y probado. Te paso los accesos y te explico el uso de cada día.",
        },
      ],
    },
    payment: {
      label: "Condiciones de pago",
      title: "Tres pagos",
      items: [
        {
          icon: "33%",
          title: "Primer pago al arrancar",
          body: "Cuando cerramos el alcance, pagas el primer tercio y reservo la fecha de inicio. Empiezo cuando entra ese pago.",
        },
        {
          icon: "33%",
          title: "Segundo pago a mitad",
          body: "A mitad entrego una parte que puedes abrir y probar. Ahí se paga el segundo tercio.",
        },
        {
          icon: "34%",
          title: "Pago final al entregar",
          body: "El último pago llega cuando el proyecto está publicado y probado.",
        },
        {
          icon: "↔",
          title: "El precio acordado",
          body: "Pagas la cifra del principio. Si cancelas, los hitos ya cobrados se quedan cobrados. Los que no han llegado no se deben.",
        },
      ],
    },
    faq: {
      label: "Preguntas",
      title: "Preguntas frecuentes",
      items: [
        {
          q: "¿Qué proyectos aceptas?",
          a: "Sistemas a medida, automatizaciones, integraciones y webs. Si el proyecto queda fuera de eso, te lo digo en la primera respuesta.",
        },
        {
          q: "¿Tengo que llegar con el proyecto definido?",
          a: "No. Con el problema me basta para decirte si lo hago y cómo. Ayuda saber qué resultado buscas.",
        },
        {
          q: "¿Cuánto tarda un proyecto?",
          a: "Un proyecto pequeño puede estar en unos días. Uno con varias integraciones tarda más. El plazo va escrito en la propuesta, cuando ya sé el alcance.",
        },
        {
          q: "¿Hay mantenimiento después de entregar?",
          a: "Si hace falta, sí. Un fallo o una pieza nueva se habla aparte. No vendo un plan de soporte con precio fijo.",
        },
        {
          q: "¿Cómo funciona el pago?",
          a: "Son tres pagos: 33% al empezar, 33% cuando hay una parte que puedes probar y 34% al publicar. En un proyecto muy pequeño y cerrado se puede cambiar.",
        },
      ],
    },
    contact: {
      label: "Contacto",
      title: "¿Tienes un proyecto?",
      subtitle:
        "Cuéntame qué necesitas. Si lo puedo hacer, te digo cómo seguimos. Si no puedo, te lo digo en esa respuesta.",
      whatsapp: "Hola%20Jonathan%2C%20me%20interesa%20hablar%20sobre%20un%20proyecto",
      emailSubject: "Proyecto%20freelance",
      github: "Ver GitHub",
      footer: "España. Respondo en menos de 24 horas.",
    },
    footer: {
      rights: "Todos los derechos reservados",
    },
  },

  en: {
    nav: {
      services: "Services",
      projects: "Projects",
      lab: "Lab",
      about: "About",
      contact: "Contact",
      cta: "Let's talk",
    },
    hero: {
      badge: "Available for projects",
      title: "Less manual work in your business",
      subtitle:
        "I automate bookings, orders and alerts, and I connect them to the site and the tools you already use.",
      cta: "Tell me about your project",
      ctaSecondary: "View projects",
      chat: [
        { role: "client", text: "Orders land in my inbox and I copy them into stock by hand." },
        { role: "jonathan", text: "I can connect the store to stock and send the email only when the order changes." },
        { role: "client", text: "What if it gets cancelled?" },
        { role: "jonathan", text: "Stock goes back and the customer gets the email. We check it with a test order." },
      ],
    },
    services: {
      label: "Services",
      title: "What I build",
      items: [
        {
          title: "Automations and integrations",
          subtitle: "I connect the tools you already use",
          description:
            "Nobody has to copy the booking, the order or the report by hand. The alert goes out by email, by Telegram, or by the tool you already have.",
          detail: "I work on the platform you already have.",
        },
        {
          title: "Custom systems",
          subtitle: "Scheduling, clients and your own panels",
          description:
            "When no existing tool fits, I write one. That can be online scheduling, client records, an internal panel or an API.",
          detail: "It has its own database and this business's rules.",
        },
        {
          title: "Websites",
          subtitle: "The form lands in your system",
          description:
            "The site presents the business, takes the form and passes it to the tools you already use. Technical SEO ships in the first deploy.",
          detail: "I deliver it live. The layout is clear and people can use it.",
        },
      ],
    },
    about: {
      label: "About",
      title: "Jonathan Neto",
      paragraphs: [
        "I'm finishing a higher degree in multiplatform application development, and I work on my own.",
        "I build automations, systems and websites. I deliver it live, and it does the task you described.",
        "If the project is clear, I start. If it isn't, we settle it in the first conversation.",
        "If I can't do it, I say so before I charge.",
      ],
      location: "Spain",
      stack: [
        { label: "Languages", value: "Python · JavaScript · TypeScript · SQL" },
        { label: "Web", value: "Next.js · Astro · React · FastAPI" },
        { label: "Automation", value: "n8n · Webhooks · Cron" },
        { label: "Infra", value: "Docker · Railway · Cloudflare · Fly.io" },
        { label: "Tools", value: "Git · PostgreSQL · Supabase · SQLite" },
      ],
    },
    projects: {
      label: "Projects",
      title: "Things I've built",
      code: "Code",
      liveDemo: "View site",
      count: "projects",
      items: [
        {
          title: "Absoluto Reformas",
          subtitle: "New identity and corporate website",
          kind: "Website",
          description:
            "I replaced a generic template with a custom site. The quote form carries context from one page to the next. It has a before-and-after gallery, and the visual identity is new.",
          status: "Live",
          detail:
            "It has Schema.org structured data, a sitemap and metadata on each page. Google Search Console has it indexed.",
        },
        {
          title: "Convenios al día",
          subtitle: "Collective agreement alerts from Spain's official gazettes",
          kind: "Automation",
          description:
            "Every morning it checks the BOE and the BOCM and sends a Telegram alert when something about the collective agreements you follow is published: pay tables, revisions, extensions or a new agreement. If nothing comes out, it stays quiet.",
          status: "Live",
          detail:
            "It runs on open data: the BOE API and the BOCM RSS feed. It reads the type of publication from the title and is tested against two years of BOE. It uses no paid keys. MIT license.",
        },
        {
          title: "The Usual",
          subtitle: "Digital stamp cards on your own server",
          kind: "System",
          description:
            "Customers sign up with a QR code, staff scan their card and the stamp appears on the customer's phone at once. There is no app to install. There is no monthly fee. Customer data stays on your server.",
          status: "Open source",
          detail:
            "Built for people who aren't computer people: the staff panel is a search box and one big button. The Google Wallet pass is optional, it installs with Docker and the license is AGPL-3.0.",
        },
        {
          title: "Loyalty Wallet",
          subtitle: "Loyalty card for Apple Wallet and Google Wallet",
          kind: "System",
          description:
            "The client adds the card to Apple Wallet or Google Wallet and the stamp shows up on the phone. They don't install an app.",
          status: "Completed",
          detail:
            "On iOS the alert goes out through APNs over HTTP/2. On Android it goes through the Google Wallet API. The admin panel installs as a PWA and handles clients, stamps, VIP expiry and email reminders.",
        },
        {
          title: "ThreadBot",
          subtitle: "Assistant for a clothing store",
          kind: "AI",
          description:
            "A chatbot for a clothing store. It shows the catalog, records the order and checks stock. When an order changes, n8n sends the email.",
          status: "Completed",
          detail:
            "The bot reads the current catalog and the status of each order.",
        },
        {
          title: "Digital Artist Portfolio",
          subtitle: "Site for a character illustrator",
          kind: "Website",
          description:
            "Visitors filter the pieces and can hide the ones they don't want to see. On desktop, the image opens large.",
          status: "Completed",
          detail:
            "A static Astro site, published on Vercel. Dark background.",
        },
        {
          title: "Client Portal",
          subtitle: "Onboarding for new clients",
          kind: "System",
          description:
            "Each client goes through onboarding in their own space and only sees their own data.",
          status: "Live",
          detail:
            "Supabase restricts rows with Row Level Security. Changing the URL does not show another client's data.",
        },
      ],
    },
    lab: {
      title: "Lab",
      intro: "Tools I build for myself and leave open. They're for people who code.",
      code: "Code",
      business: "Looking for something for your business? That's in",
      businessLink: "Projects",
      items: [
        {
          title: "Static Terminal",
          tagline: "A macOS terminal with its tabs in a side list.",
          text: [
            "With Claude Code in one tab, Codex in another and three projects open, the row at the top runs out of room and you can't read the names anymore.",
            "Here the tabs go in a list on the left, with the logo of the agent running in each one. You can give them a name, a color and labels, and those are saved when you close.",
          ],
          download: "Download for macOS",
          note: "Apple Silicon only. It isn't signed with Apple yet, so you have to allow it by hand the first time:",
          noteLink: "here's how",
          imageAlt: "Static Terminal with its tabs in a sidebar, each with its logo, color and labels",
        },
      ],
    },
    process: {
      label: "How I work",
      title: "How a project goes",
      steps: [
        {
          num: "01",
          title: "You tell me the problem",
          body: "A message or a short call is enough. From the problem and the result you want, I tell you whether I can do it and how.",
        },
        {
          num: "02",
          title: "I send the scope and the price",
          body: "First I look at what has to be built. Then I send the proposal with the price. The figure comes from the scope.",
        },
        {
          num: "03",
          title: "I build it, and you follow it in the portal",
          body: "You open your client portal and see the current phase and what comes next.",
        },
        {
          num: "04",
          title: "I hand it over live",
          body: "It is deployed and tested. I give you access and explain day-to-day use.",
        },
      ],
    },
    payment: {
      label: "Payment terms",
      title: "Three payments",
      items: [
        {
          icon: "33%",
          title: "First payment to start",
          body: "When we lock the scope, you pay the first third and I reserve the start date. I start when that payment arrives.",
        },
        {
          icon: "33%",
          title: "Second payment at the midpoint",
          body: "At the midpoint I deliver a part you can open and test. That is when the second third is paid.",
        },
        {
          icon: "34%",
          title: "Final payment on delivery",
          body: "The last payment is due when the project is live and tested.",
        },
        {
          icon: "↔",
          title: "The agreed price",
          body: "You pay the figure from the start. If you cancel, payments already made stay paid. Milestones you have not reached are not owed.",
        },
      ],
    },
    faq: {
      label: "FAQ",
      title: "Frequently asked questions",
      items: [
        {
          q: "What projects do you take?",
          a: "Custom systems, automations, integrations and websites. If a project falls outside that, I say so in the first reply.",
        },
        {
          q: "Do I need a defined project before I write?",
          a: "No. The problem is enough for me to say whether I can do it and how. It helps to know the result you want.",
        },
        {
          q: "How long does a project take?",
          a: "A small project can be done in a few days. One with several integrations takes longer. The timeline is written in the proposal, once I know the scope.",
        },
        {
          q: "Is there maintenance after delivery?",
          a: "If you need it, yes. A bug or a new piece is scoped on its own. I don't sell a support plan with a fixed price.",
        },
        {
          q: "How does payment work?",
          a: "Three payments: 33% to start, 33% when there is a part you can test, and 34% when it goes live. A very small, closed project can use a different split.",
        },
      ],
    },
    contact: {
      label: "Contact",
      title: "Got a project?",
      subtitle:
        "Tell me what you need. If I can do it, I tell you how we proceed. If I can't, I say so in that reply.",
      whatsapp: "Hi%20Jonathan%2C%20I%27m%20interested%20in%20discussing%20a%20project",
      emailSubject: "Freelance%20project",
      github: "View GitHub",
      footer: "Spain. I reply within 24 hours.",
    },
    footer: {
      rights: "All rights reserved",
    },
  },
} as const;

export type Translations = (typeof translations)["es"];
