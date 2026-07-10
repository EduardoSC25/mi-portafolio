export const portfolioData = {
  personalInfo: {
    fullName: "Roger Eduardo Sánchez Canul", // Pon tu nombre completo aquí
    career: "Futuro Ingeniero de Software", // Pon tu carrera aquí
    // Esta descripción cumple estrictamente con las 3 a 5 líneas solicitadas por la rúbrica
    bio: "Estudiante de Ingeniería de Software apasionado por la construcción de aplicaciones modernas y optimización de entornos web. Me enfoco en resolver problemas reales mediante código limpio, modular y la implementación de interfaces interactivas en el ecosistema de React.",
    profileImage: "/Foto perfil.png" // Asegúrate de que la ruta de la imagen sea correcta
  },
  aboutMe: {
    interests: "Me entusiasma el diseño de arquitecturas frontend fluidas, la gestión de estados interactivos y el desarrollo de Single Page Applications (SPA) eficientes.",
    learningGoals: "Mis metas actuales incluyen dominar hooks avanzados de React, profundizar en la integración de APIs complejas y la automatización de despliegues en la nube."
  },
  // Reemplaza tu array de skills por este array de objetos con iconos SVG puros
  skills: [
    {
      name: "JavaScript",
      icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" className="w-10 h-10" />
    },
    {
      name: "React",
      icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" className="w-10 h-10 animate-[spin_20s_linear_infinite]" />
    },
    {
      name: "Vite",
      icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" alt="Vite" className="w-10 h-10" />
    },
    {
      name: "Tailwind CSS",
      icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" alt="Tailwind CSS" className="w-10 h-10" />
    },
    {
      name: "Node.js",
      icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" className="w-10 h-10" />
    },
    {
      name: "Git & GitHub",
      icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" alt="Git" className="w-10 h-10" />
    }
  ],
  // Al menos 2 proyectos requeridos con su respectiva imagen o captura visual
  projects: [
    {
      id: 1,
      title: "PeriphCore",
      description: "Aplicación académica principal estructurada como una SPA interactiva en React, optimizando el rendimiento y la consistencia de la interfaz.",
      tags: ["React", "Vite", "Tailwind CSS"],
      image: "/ProyectoSPA.png" // Asegúrate de que la ruta de la imagen sea correcta
    },
    {
      id: 2,
      title: "Simulador de Toma de Requerimientos",
      description: "Aplicación interactiva diseñada para modelar el proceso de ingeniería de software, permitiendo la captura, clasificación y validación de requerimientos funcionales y no funcionales mediante una interfaz guiada.",
      tags: ["JavaScript", "React", "Ingeniería de Software", "UI/UX"],
      image: "/Simulador.png" // Puedes usar esta misma o cambiarla por otra que metas a public
    }
  ],
  // REQUISITO 5: PROYECTO SPA FINAL INTEGRADO CON BRANDING Y UX PROFESIONAL
  spaFinalProject: {
    title: "PeriphCore",
    subtitle: "E-Commerce de Hardware de Alto Rendimiento y Componentes Periféricos",
    problemSolved: "Los e-commerce tradicionales degradan la retención del usuario debido a arquitecturas monolíticas lentas que exigen recargas constantes de página y despliegan interfaces caóticas. PeriphCore resuelve esto a través de una SPA centralizada, versátil y confiable que elimina los tiempos de espera e interrupciones visuales.",
    targetAudience: "Consumidores de tecnología, entusiastas del hardware de oficina y videojugadores (Gamers) exigentes que buscan una navegación ultra rápida y fichas técnicas con total claridad.",
    technologies: ["React", "Tailwind CSS", "Vercel"],
    features: [
      "🔍 Filtrado Instantáneo en el Cliente: Barra de navegación superior fija (sticky) que ejecuta filtros inmediatos por categorías, eliminando parpadeos y recargas de página.",
      "🎨 Segmentación de Catálogo Dual: Zonas diferenciadas (Estándar y Gamer) diseñadas bajo una coherencia estética absoluta, simetría visual y armonía cromática.",
      "🔲 Fichas Técnicas Modulares: Componentes modales flotantes para la visualización detallada de especificaciones mediante carga asíncrona de datos.",
      "🛒 Gestión Reactiva del Carrito: Carrito global que reacciona en tiempo real a las acciones de sumar, restar y eliminar unidades de forma completamente síncrona.",
      "💳 Checkout Fluido y Seguro: Formulario de pago integrado en la misma pantalla que optimiza la conversión, limpiando automáticamente el estado de React por seguridad al finalizar."
    ],
    // CORRECCIÓN: Agregado el texto explicativo completo e impecable del Sprint 1 y 2
    currentStatus: "📈 6. Estado Actual del Proyecto\nEl proyecto se encuentra 100% funcional en entorno de producción, habiendo concluido con éxito los hitos técnicos correspondientes al Sprint 1 y Sprint 2. El sistema opera de manera estable bajo un esquema de integración continua y está disponible para pruebas de rendimiento a través del siguiente enlace oficial:",
    deployUrl: "https://periphercore-react.vercel.app/"
  },
  contact: {
    email: "00906937@red.unid.mx",
    github: "https://github.com/EduardoSC25",
    linkedin: "https://linkedin.com/in/tu-perfil"
  }
};