/* ORVIX · Edición del negocio: cambia los valores de este archivo. */
window.ORVIX_CONFIG = {
  business: {
    name: "ORVIX Barbería",
    slogan: "Cuidado con carácter.",
    description:
      "Un espacio pensado para bajar el ritmo, cuidar los detalles y salir con una versión de ti que se siente auténtica.",
    about:
      "ORVIX nace de una idea sencilla: el cuidado personal merece tiempo y atención. Creamos un espacio tranquilo donde la técnica, la conversación y la hospitalidad tienen el mismo valor.",
    address: "Antonio Plaza",
    city: "San Miguel de Allende",
    state: "Guanajuato",
    country: "México",
    phone: "",
    email: "",
    openDays: "Lunes a sábado",
    hours: "12:00 p. m. a 6:00 p. m.",
    barbers: [
      {
        name: "Eloy Morales Muñoz",
        role: "Barbero · Especialista en corte y barba",
        bio: "Con una mirada atenta al detalle y un trato relajado, Eloy trabaja cada corte de forma personal. Su objetivo es que el resultado se sienta natural y funcione contigo todos los días.",
        image: "assets/general/barbero-eloy.jpg"
      }
    ],
    social: {
      instagram: "#pendiente-instagram",
      facebook: "#pendiente-facebook",
      tiktok: "#pendiente-tiktok"
    },
    logo: "assets/logo/orvix-logo-transparent.png",
    mapQuery: "Antonio Plaza, San Miguel de Allende, Guanajuato, México"
  },
  calendars: {
    corte: "https://link.digitalownersystem.com/widget/booking/ABnZCgiSaWrDCBINEomD",
    corteNinos: "",
    rasurado: "",
    barba: "",
    afeitado: "",
    barbaPremium: "",
    cejas: ""
  },
  services: [
    {
      id: "corte",
      name: "Corte de cabello",
      description: "Un corte a tu estilo, perfilado y terminado con atención al detalle.",
      price: "$180 MXN",
      duration: "45 minutos",
      image: "assets/servicios/alta-resolucion/corte-hd.jpg",
      calendar: "corte",
      active: true
    },
    {
      id: "corte-ninos",
      name: "Corte para niños",
      description: "Un corte cómodo y con paciencia, pensado para los más jóvenes.",
      price: "$150 MXN",
      duration: "35 minutos",
      image: "assets/servicios/alta-resolucion/corte-ninos-hd.jpg",
      calendar: "corteNinos",
      active: true
    },
    {
      id: "rasurado",
      name: "Rasurado de cabeza",
      description: "Afeitado cuidadoso y uniforme para un acabado limpio.",
      price: "$150–$180 MXN",
      duration: "35 minutos",
      image: "assets/servicios/alta-resolucion/rasurado-cabeza-hd.jpg",
      calendar: "rasurado",
      active: true
    },
    {
      id: "barba",
      name: "Recorte de barba",
      description: "Forma, longitud y contornos definidos para acompañar tu rostro.",
      price: "Desde $100 MXN",
      duration: "20 minutos",
      image: "assets/servicios/alta-resolucion/recorte-barba-hd.jpg",
      calendar: "barba",
      active: true
    },
    {
      id: "afeitado",
      name: "Afeitado",
      description: "Un afeitado clásico, preciso y sin prisas.",
      price: "$100 MXN",
      duration: "15 minutos",
      image: "assets/servicios/alta-resolucion/afeitado-hd.jpg",
      calendar: "afeitado",
      active: true
    },
    {
      id: "barba-premium",
      name: "Barba premium",
      description: "Ritual de barba con toalla caliente, perfilado y cuidado final.",
      price: "$150 MXN",
      duration: "35 minutos",
      image: "assets/servicios/alta-resolucion/barba-premium-hd.jpg",
      calendar: "barbaPremium",
      active: true
    },
    {
      id: "cejas",
      name: "Recorte de cejas",
      description: "Un arreglo sutil que mantiene una apariencia natural y limpia.",
      price: "$30 MXN",
      duration: "10 minutos",
      image: "assets/servicios/alta-resolucion/recorte-cejas-hd.jpg",
      calendar: "cejas",
      active: true
    }
  ],
  chatbot: {
    provider: "LeadConnector",
    widgetId: "6b23804eafbbd9713eff8fc7",
    loaderUrl: "https://widgets.leadconnectorhq.com/loader.js",
    resourcesUrl: "https://widgets.leadconnectorhq.com/chat-widget/loader.js",
    openEvents: ["LC_WIDGET_OPEN", "openChatWidget"]
  },
  visual: {
    heroImage: "assets/general/barberia-hero.jpg",
    aboutImage: "assets/general/barberia-hero.jpg",
    currency: "MXN"
  }
};
