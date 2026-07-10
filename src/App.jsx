import React, { useState, useEffect } from 'react';
import { portfolioData } from './data/portfolioData';

export default function App() {
  // ==========================================
  // 1. FUNDAMENTO: ESTADOS (useState)
  // ==========================================
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isContactOpen, setIsContactOpen] = useState(false);

  // Arreglo para mapear dinámicamente las secciones en el Navbar
  const navigationLinks = [
    { name: "Inicio", href: "#inicio" },
    { name: "Sobre Mí", href: "#sobre-mi" },
    { name: "Habilidades", href: "#habilidades" },
    { name: "Proyectos", href: "#proyectos" },
    { name: "Proyecto SPA", href: "#proyecto-spa" }
  ];

  // ==========================================
  // 2. FUNDAMENTO: EFECTOS (useEffect)
  // ==========================================
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Agregar la propiedad scroll-smooth al elemento HTML dinámicamente
  useEffect(() => {
    document.documentElement.classList.add('scroll-smooth');
  }, []);

  // ==========================================
  // 3. FUNDAMENTO: RENDERIZADO CONDICIONAL (Carga)
  // ==========================================
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-100">
        <div className="animate-spin rounded-full h-14 w-14 border-t-2 border-b-2 border-emerald-400 mb-6"></div>
        <p className="text-xs tracking-widest text-slate-400 uppercase animate-pulse font-mono">
          Inicializando componentes...
        </p>
      </div>
    );
  }

  // ==========================================
  // 4. RENDERIZADO PRINCIPAL CON NAVBAR DINÁMICO
  // ==========================================
  return (
    <div className={`min-h-screen font-sans transition-colors duration-500 selection:bg-emerald-500/30 ${
      darkMode ? 'bg-[#0f172a] text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      
      {/* BARRA DE NAVEGACIÓN (NAVBAR COMPLETAMENTE REPARADO Y CON TÍTULO NUEVO) */}
      <header className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-300 ${
        darkMode ? 'bg-[#0f172a]/80 border-slate-800/60' : 'bg-white/80 border-slate-200/80'
      } px-6 py-4`}>
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          
          {/* TÍTULO PROFESIONAL EN LUGAR DE REPETIR TU NOMBRE */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></div>
            <span className="font-mono text-xs md:text-sm tracking-wider font-bold text-slate-300">
              Portafolio Profesional
            </span>
          </div>
          
          {/* MENÚ DE ENLACES DE ANCLAJE (Uso de .map() para navegación dinámica) */}
          <nav className="flex items-center gap-1 sm:gap-4 md:gap-6">
            {navigationLinks.map((link, index) => (
              <a 
                key={index} 
                href={link.href}
                className={`text-xs md:text-sm font-medium px-2 py-1 rounded-lg transition-colors duration-200 ${
                  darkMode ? 'text-slate-400 hover:text-emerald-400 hover:bg-slate-900/50' : 'text-slate-600 hover:text-emerald-600 hover:bg-slate-100'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>
          
          {/* BOTÓN DE CAMBIO DE MODO */}
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all duration-300 shadow-sm ${
              darkMode 
                ? 'bg-slate-900 border-slate-800 text-yellow-400 hover:bg-slate-800' 
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {darkMode ? '☀️ Claro' : '🌙 Oscuro'}
          </button>
        </div>
      </header>

      {/* CONTENIDO DEL PORTAFOLIO */}
      <main className="max-w-4xl mx-auto px-6 py-16 md:py-24 space-y-32">
        
        {/* REQUISITO 1: PRESENTACIÓN TOTALMENTE CENTRADA (Corregido) */}
        <section id="inicio" className="flex flex-col items-center text-center space-y-6 pt-10">
          
          {/* Contenedor de la Imagen Personal Centrada */}
          <div className="relative group w-40 h-40 md:w-48 md:h-48 mb-2">
            {/* Efecto de halo brillante de fondo que reacciona al hover */}
            <div className="absolute inset-0 bg-linear-to-r from-emerald-400 to-cyan-400 rounded-full blur-md opacity-25 group-hover:opacity-40 transition-opacity duration-500"></div>
            
            {/* Foto de Perfil Circular Impecable */}
            <img 
              src={portfolioData.personalInfo.profileImage} 
              alt={portfolioData.personalInfo.fullName} 
              className="w-full h-full object-cover rounded-full border-2 border-emerald-500/30 relative z-10 shadow-xl group-hover:scale-[1.02] transition-transform duration-500"
            />
          </div>

          {/* Etiqueta de la Carrera */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <span>🚀 {portfolioData.personalInfo.career}</span>
          </div>

          {/* Nombre con Gradiente de Texto de v4 */}
          <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-tight max-w-3xl">
            Hola, soy <span className="bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">{portfolioData.personalInfo.fullName}</span>
          </h2>

          {/* Breve Descripción Personal (Manteniendo las 3 a 5 líneas solicitadas) */}
          <p className={`text-base md:text-lg leading-relaxed max-w-2xl ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            {portfolioData.personalInfo.bio}
          </p>

          {/* Botón de Acción Centrado */}
          <div className="pt-2">
            <button 
              onClick={() => setIsContactOpen(true)}
              className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              Contactar Profesional
            </button>
          </div>
        </section>

        {/* REQUISITO 2: SOBRE MÍ (ID: sobre-mi) */}
        <section id="sobre-mi" className={`grid md:grid-cols-2 gap-8 border-t pt-24 ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
          <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
            <h3 className="text-xl font-bold mb-3 flex items-center gap-2">🎯 Intereses Profesionales</h3>
            <p className={`text-sm md:text-base leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              {portfolioData.aboutMe.interests}
            </p>
          </div>
          <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
            <h3 className="text-xl font-bold mb-3 flex items-center gap-2">📚 Áreas por Aprender</h3>
            <p className={`text-sm md:text-base leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              {portfolioData.aboutMe.learningGoals}
            </p>
          </div>
        </section>

        {/* REQUISITO 3: HABILIDADES EN TARJETAS CON ICONOS (Fundamento: .map() avanzado) */}
        <section id="habilidades" className="space-y-6 pt-10">
          <h3 className="text-2xl font-extrabold tracking-tight">Habilidades y Tecnologías</h3>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {portfolioData.skills.map((skill, index) => (
              <div 
                key={index} 
                className={`p-5 rounded-2xl border flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:-translate-y-1.5 shadow-sm group ${
                  darkMode 
                    ? 'bg-slate-900/40 border-slate-800/60 hover:bg-slate-900/80 hover:border-emerald-500/30' 
                    : 'bg-white border-slate-200 hover:shadow-md hover:border-emerald-500/30'
                }`}
              >
                {/* Renderizado dinámico del icono SVG inyectado en el objeto */}
                <div className="p-3 rounded-xl bg-slate-950/20 group-hover:scale-110 transition-transform duration-300">
                  {skill.icon}
                </div>
                
                {/* Nombre de la Tecnología */}
                <span className={`text-xs font-mono font-bold tracking-wide transition-colors ${
                  darkMode ? 'text-slate-400 group-hover:text-emerald-400' : 'text-slate-600 group-hover:text-emerald-600'
                }`}>
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* REQUISITO 4: PROYECTOS (ID: proyectos) */}
        <section id="proyectos" className="space-y-8 pt-10">
          <h3 className="text-2xl font-extrabold tracking-tight">Proyectos Destacados</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {portfolioData.projects.map((project) => (
              <div 
                key={project.id} 
                className={`rounded-2xl overflow-hidden border transition-all flex flex-col justify-between ${
                  darkMode ? 'bg-slate-900/40 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 shadow-sm'
                }`}
              >
                <div>
                  <div className="h-48 overflow-hidden bg-slate-900">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover opacity-90"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <h4 className="text-xl font-bold tracking-tight">{project.title}</h4>
                    <p className={`text-sm leading-relaxed line-clamp-3 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      {project.description}
                    </p>
                  </div>
                </div>
                
                <div className="p-6 pt-0 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-xs font-mono rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button 
                    onClick={() => setSelectedProject(project)}
                    className="w-full text-center text-xs font-bold uppercase tracking-wider py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-all border border-slate-700"
                  >
                    Detalles del Proyecto
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* REQUISITO 5: PROYECTO SPA FINAL (ID: proyecto-spa) */}
        <section id="proyecto-spa" className={`p-6 md:p-8 rounded-2xl border transition-all pt-10 ${
          darkMode ? 'bg-slate-900/20 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-slate-800/40 pb-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">Entrega de Asignación</span>
              <h3 className="text-2xl font-black tracking-tight mt-1">{portfolioData.spaFinalProject.title}</h3>
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <h5 className="text-xs font-bold uppercase text-slate-400 font-mono">Problema que resuelve</h5>
                <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {portfolioData.spaFinalProject.problemSolved}
                </p>
              </div>
              <div className="space-y-1">
                <h5 className="text-xs font-bold uppercase text-slate-400 font-mono">Público Objetivo</h5>
                <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {portfolioData.spaFinalProject.targetAudience}
                </p>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <h5 className="text-xs font-bold uppercase text-slate-400 font-mono">Funcionalidades Principales</h5>
              <ul className="grid sm:grid-cols-2 gap-2 text-sm">
                {portfolioData.spaFinalProject.features.map((feature, index) => (
                  <li key={index} className={`flex items-start gap-2 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    <span className="text-emerald-400 mt-0.5">✔</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* ESTADO ACTUAL Y ENLACE DE DESPLIEGUE A VERCEL */}
          <div className="mt-6 p-4 rounded-xl border border-emerald-500/10 bg-emerald-500/5 space-y-4">
            <p className={`text-sm leading-relaxed whitespace-pre-line ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              {portfolioData.spaFinalProject.currentStatus}
            </p>
            
            {portfolioData.spaFinalProject.deployUrl && (
              <div className="pt-2">
                <a 
                  href={portfolioData.spaFinalProject.deployUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-sm font-bold rounded-lg shadow-md transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>🔗 Visitar Sitio en Producción (Vercel)</span>
                </a>
              </div>
            )}
          </div>
          </div>
        </section>

      </main>

      {/* ======================================================= */}
      {/* MODALES INTERACTIVOS */}
      {/* ======================================================= */}

      {/* MODAL 1: DETALLES */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-lg rounded-2xl border p-6 space-y-4 shadow-2xl ${
            darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <h4 className="text-2xl font-bold tracking-tight text-emerald-400">{selectedProject.title}</h4>
            <p className={`text-sm md:text-base leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              {selectedProject.description}
            </p>
            <div className="flex justify-end pt-4">
              <button 
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-xl text-xs uppercase transition-colors"
              >
                Cerrar Ventana
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: CONTACTO */}
      {isContactOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className={`w-full max-w-md rounded-2xl border p-6 space-y-6 shadow-2xl ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className="flex justify-between items-center border-b border-slate-800/40 pb-3">
              <h4 className="text-xl font-bold tracking-tight">Canales Profesionales</h4>
              <button 
                onClick={() => setIsContactOpen(false)}
                className="text-slate-400 hover:text-slate-200 font-bold text-base"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4 font-mono">
              <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <span className="text-xs text-slate-400 block uppercase font-bold tracking-wider mb-1">📬 Correo Institucional</span>
                <a href={`mailto:${portfolioData.contact.email}`} className="text-emerald-400 text-sm hover:underline font-medium break-all">
                  {portfolioData.contact.email}
                </a>
              </div>
              <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <span className="text-xs text-slate-400 block uppercase font-bold tracking-wider mb-1">💻 GitHub Workspace</span>
                <a href={portfolioData.contact.github} target="_blank" rel="noreferrer" className="text-emerald-400 text-sm hover:underline font-medium break-all">
                  {portfolioData.contact.github}
                </a>
              </div>
              <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <span className="text-xs text-slate-400 block uppercase font-bold tracking-wider mb-1">💼 Red de Contacto</span>
                <a href={portfolioData.contact.linkedin} target="_blank" rel="noreferrer" className="text-emerald-400 text-sm hover:underline font-medium break-all">
                  {portfolioData.contact.linkedin}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER GENERAL */}
      <footer className={`text-center py-10 text-xs font-mono border-t transition-colors ${
        darkMode ? 'text-slate-500 border-slate-900 bg-slate-950' : 'text-slate-400 border-slate-200 bg-slate-100'
      }`}>
        &copy; {new Date().getFullYear()} — Portafolio Profesional Académico.
      </footer>
    </div>
  );
}