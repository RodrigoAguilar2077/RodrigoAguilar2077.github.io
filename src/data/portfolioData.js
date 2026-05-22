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
      category: "Languages",
      items: [
        { name: "HTML5", color: "#E34F26", icon: "html5" },
        { name: "CSS3", color: "#1572B6", icon: "css3" },
        { name: "JavaScript", color: "#F7DF1E", textDark: true, icon: "javascript" },
        { name: "Java", color: "#ED8B00", icon: "java" },
        { name: "Python", color: "#3776AB", icon: "python" },
        { name: "Kotlin", color: "#7F52FF", icon: "kotlin" },
        { name: "Dart", color: "#0175C2", icon: "dart" }
      ]
    },
    {
      category: "Frameworks",
      items: [
        { name: "React", color: "#61DAFB", textDark: true, icon: "react" },
        { name: "Flutter", color: "#02569B", icon: "flutter" },
        { name: "TailwindCSS", color: "#06B6D4", icon: "tailwindcss" },
        { name: "Bootstrap", color: "#7952B3", icon: "bootstrap" },
        { name: "Vue.js", color: "#4FC08D", icon: "vuejs" },
        { name: "Node.js", color: "#339933", icon: "nodejs" }
      ]
    },
    {
      category: "Databases",
      items: [
        { name: "MySQL", color: "#4479A1", icon: "mysql" },
        { name: "PostgreSQL", color: "#4169E1", icon: "postgresql" },
        { name: "MongoDB", color: "#47A248", icon: "mongodb" },
        { name: "Firebase", color: "#FFCA28", textDark: true, icon: "firebase" }
      ]
    },
    {
      category: "IDE",
      items: [
        { name: "Android Studio", color: "#3DDC84", icon: "androidstudio" },
        { name: "Visual Studio Code", color: "#007ACC", icon: "vscode" }
      ]
    },
    {
      category: "Other Tools and Technologies",
      items: [
        { name: "Git", color: "#F05032", icon: "git" },
        { name: "GitHub", color: "#6e40c9", icon: "github" },
        { name: "Figma", color: "#F24E1E", icon: "figma" }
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
      image: "smarthome_iot_dashboard"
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
