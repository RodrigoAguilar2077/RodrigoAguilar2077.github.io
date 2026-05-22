export const portfolioData = {
  name: "Rodrigo Aguilar Flores",
  role: "Desarrollador Web, Móvil & Wearable",
  bio: "Soy un desarrollador enfocado en la creación de aplicaciones web y móviles modernas. Me gusta construir soluciones funcionales, intuitivas y orientadas a mejorar la experiencia del usuario. Actualmente trabajo en proyectos que integran desarrollo móvil, web y dispositivos inteligentes.",
  about: {
    title: "Creando el puente entre el software moderno y el mundo físico",
    description: "Mi pasión reside en construir aplicaciones que no solo vivan en la pantalla, sino que también interactúen de manera inteligente con su entorno. Busco siempre crear soluciones eficientes, elegantes y fáciles de usar.",
    stats: [
      { label: "Años de Experiencia", value: "2+" },
      { label: "Proyectos Completados", value: "3+" },
      { label: "Dispositivos Conectados", value: "4+" },
      { label: "Tazas de Café", value: "∞" }
    ]
  },
  skills: [
    {
      category: "Lenguajes",
      items: [
        { name: "JavaScript", level: "Avanzado" },
        { name: "Dart", level: "Intermedio" },
        { name: "Python", level: "Avanzado" }
      ]
    },
    {
      category: "Frontend & Móvil",
      items: [
        { name: "React", level: "Avanzado" },
        { name: "Flutter", level: "Intermedio" },
        { name: "TailwindCSS", level: "Avanzado" }
      ]
    },
    {
      category: "Backend & Cloud",
      items: [
        { name: "Node.js", level: "Avanzado" },
        { name: "Firebase", level: "Avanzado" }
      ]
    },
    {
      category: "Herramientas & Hardware",
      items: [
        { name: "Git", level: "Avanzado" },
        { name: "IoT Integration", level: "Intermedio" }
      ]
    }
  ],
  projects: [
    {
      id: 1,
      title: "SmartHome IoT Dashboard",
      description: "Plataforma web de monitoreo y control en tiempo real para dispositivos domésticos inteligentes. Integra protocolos WebSockets para baja latencia y un diseño premium interactivo.",
      category: "IoT",
      tags: ["React", "Node.js", "TailwindCSS", "IoT"],
      link: "https://github.com/rodrigo-aguilar/smarthome-iot",
      demo: "https://smarthome-iot.example.com",
      image: "smarthome_iot_dashboard" // We will generate an image or use standard visual patterns
    },
    {
      id: 2,
      title: "EcoRoute Mobile App",
      description: "Aplicación móvil para la optimización de rutas sustentables y cálculo de huella de carbono. Cuenta con mapas interactivos y sincronización de datos en tiempo real.",
      category: "Móvil",
      tags: ["Flutter", "Dart", "Firebase", "Maps API"],
      link: "https://github.com/rodrigo-aguilar/ecoroute-app",
      demo: "https://ecoroute.example.com",
      image: "ecoroute_mobile_app"
    },
    {
      id: 3,
      title: "AgriTech Telemetry Grid",
      description: "Sistema de telemetría agrícola que recopila humedad, temperatura y luz de múltiples sensores de campo, visualizados en un panel web interactivo para análisis predictivo.",
      category: "Web",
      tags: ["React", "Python", "TailwindCSS", "Firebase"],
      link: "https://github.com/rodrigo-aguilar/agritech-telemetry",
      demo: "https://agritech.example.com",
      image: "agritech_telemetry_grid"
    },
    {
      id: 4,
      title: "DevFlow Kanban Board",
      description: "Gestor de tareas ágil para equipos de desarrollo enfocado en la velocidad y la simplicidad visual. Incluye soporte para colaboración en tiempo real y drag-and-drop.",
      category: "Web",
      tags: ["React", "Firebase", "TailwindCSS"],
      link: "https://github.com/rodrigo-aguilar/devflow-board",
      demo: "https://devflow.example.com",
      image: "devflow_kanban_board"
    }
  ],
  contact: {
    email: "rodrigo.aguilar.flores4@gmail.com",
    github: "https://github.com/RodrigoAguilar2077",
    linkedin: "https://www.linkedin.com/in/rodrigo-aguilar-flores-580036331/",
    location: "México"
  }
};
