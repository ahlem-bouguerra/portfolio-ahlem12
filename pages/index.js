import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Code, GraduationCap, Award, Menu, X, Github, Linkedin, Download, ExternalLink, Sparkles, Rocket, Zap } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const skills = {
    "Langages": ["Python", "Java", "C++", "Dart", "PHP", "JavaScript"],
    "Backend": ["Django", "Laravel", "Spring Boot", "Express.js", "RESTful API"],
    "Frontend": ["React.js", "Next.js", "HTML/CSS", "Responsive Design"],
    "Mobile": ["Android Studio", "Flutter", "React Native"],
    "Bases de données": ["MySQL", "PostgreSQL", "MongoDB"],
    "Outils": ["Git", "GitHub", "IntelliJ", "VS Code", "UML", "Scrum"]
  };

  const experiences = [
    {
      title: "Stage professionnel",
      company: "MindCraft2B",
      period: "Août 2025 - Présent",
      location: "Sousse",
      description: "Conception et développement d'un ERP pour garages mécaniques avec gestion complète (réservation, parc véhicules, interventions, stocks, facturation). Architecture multi-rôles sécurisée (Admin/Garage/Client) avec Express.js + Next.js.",
      tech: ["Express.js", "Next.js", "Flutter", "React Native"],
      icon: "🚀"
    },
    {
      title: "Stage de fin d'étude",
      company: "Vizmerald",
      period: "Janvier - Mai 2025",
      location: "Sousse Technopole",
      description: "Développement d'une solution digitale intégrée à Odoo : module RH (gestion employés, compétences, affectation intelligente) et module Qualité (documentation défauts, KPIs temps réel, QR code).",
      tech: ["Django", "Next.js", "PostgreSQL", "MongoDB", "Odoo"],
      icon: "💼"
    },
    {
      title: "Stage de perfectionnement",
      company: "CYBERSHIELD",
      period: "Janvier - Février 2024",
      location: "Khzema, Sousse",
      description: "Développement d'une application e-commerce complète avec gestion dynamique des produits et système de commandes en ligne.",
      tech: ["React", "PHP", "MySQL"],
      icon: "🛒"
    },
    {
      title: "Stage d'initiation",
      company: "CYBERSHIELD",
      period: "Janvier - Février 2023",
      location: "Khzema, Sousse",
      description: "Développement d'un site web et initiation aux technologies web modernes.",
      tech: ["HTML", "CSS", "JavaScript"],
      icon: "🌐"
    }
  ];

  const projects = [
    {
      name: "ERP Garage Mécanique",
      description: "Système de gestion complet pour garages avec réservations, gestion parc véhicules, stocks et facturation",
      tech: ["Express.js", "Next.js", "Flutter"],
      type: "Professionnel",
      color: "from-purple-500 to-pink-500"
    },
    {
      name: "Solution RH & Qualité - Odoo",
      description: "Modules RH et Qualité intégrés à Odoo avec KPIs temps réel et traçabilité complète",
      tech: ["Django", "Next.js", "PostgreSQL", "MongoDB"],
      type: "Professionnel",
      color: "from-blue-500 to-cyan-500"
    },
    {
      name: "Application E-commerce",
      description: "Plateforme de vente en ligne avec gestion produits et commandes",
      tech: ["React", "PHP", "MySQL"],
      type: "Stage",
      color: "from-green-500 to-emerald-500"
    },
    {
      name: "Gestion Bibliothèque",
      description: "Application développée lors d'un hackathon pour la gestion de bibliothèque facultaire",
      tech: ["Java"],
      type: "Hackathon",
      color: "from-orange-500 to-red-500"
    }
  ];

  const education = [
    {
      degree: "Licence en Technologie Informatique",
      specialization: "Développement des Systèmes d'Information",
      school: "ISET Kairouan",
      period: "2022-2025",
      mention: "Mention Bien"
    },
    {
      degree: "Baccalauréat en Science Expérimentales",
      school: "Lycée Sidi Bou Ali - Sousse",
      period: "2022",
      mention: "Mention Assez Bien"
    }
  ];

  const formations = [
    { text: "Hackathon en Java - Développement application de gestion", icon: "⚡" },
    { text: "Formation Développement Web MERN Stack - Orange Digital Center", icon: "🌟" },
    { text: "Formation Développement Mobile Flutter - Orange Digital Center", icon: "📱" }
  ];

  const scrollToSection = (section) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"
          style={{ 
            top: mousePosition.y - 192, 
            left: mousePosition.x - 192,
            transition: 'all 0.3s ease-out'
          }}
        />
        <div className="absolute w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000 top-20 right-20" />
        <div className="absolute w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000 bottom-20 left-20" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-xl shadow-lg border-b border-purple-500/20 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white text-xl font-bold shadow-lg animate-pulse">
                AB
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Ahlem Bouguerra
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-2">
              {['about', 'skills', 'experience', 'projects', 'education', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                    activeSection === section
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg transform scale-105'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {section === 'about' ? 'À propos' : 
                   section === 'skills' ? 'Compétences' :
                   section === 'experience' ? 'Expérience' :
                   section === 'projects' ? 'Projets' :
                   section === 'education' ? 'Formation' :
                   'Contact'}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-t border-purple-500/20">
            <div className="px-4 py-3 space-y-2">
              {['about', 'skills', 'experience', 'projects', 'education', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left px-4 py-3 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white transition-all"
                >
                  {section === 'about' ? 'À propos' : 
                   section === 'skills' ? 'Compétences' :
                   section === 'experience' ? 'Expérience' :
                   section === 'projects' ? 'Projets' :
                   section === 'education' ? 'Formation' :
                   'Contact'}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="about" className="relative pt-32 pb-24 px-4 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/20 rounded-full border border-purple-500/30 backdrop-blur-sm">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span className="text-sm text-purple-300">Disponible pour opportunités</span>
              </div>
              
              <h1 className="text-6xl md:text-7xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
                  Ahlem Bouguerra
                </span>
              </h1>
              
              <p className="text-3xl font-semibold text-transparent bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text">
                Développeuse Full Stack
              </p>
              
              <p className="text-xl text-gray-300 leading-relaxed">
                Jeune diplômée passionnée par les technologies web et les bases de données. 
                Je transforme des idées en applications innovantes et performantes.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <a
                  href="mailto:ahlembouguerra@outlook.fr"
                  className="group px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 flex items-center gap-2 transform hover:scale-105"
                >
                  <Mail size={20} />
                  Me Contacter
                  <ExternalLink size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="tel:50441465"
                  className="px-8 py-4 bg-white/10 backdrop-blur-sm rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 flex items-center gap-2 border border-white/20 transform hover:scale-105"
                >
                  <Phone size={20} />
                  Appeler
                </a>
              </div>

              <div className="flex flex-wrap gap-6 text-gray-300">
                <div className="flex items-center gap-2">
                  <MapPin size={20} className="text-purple-400" />
                  <span>Sousse, Sidi Bou Ali</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap size={20} className="text-pink-400" />
                  <span>Promotion 2025</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative w-80 h-80 mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full animate-spin-slow opacity-75 blur-2xl" />
                <div className="absolute inset-4 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-9xl font-bold shadow-2xl">
                  AB
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Compétences Techniques
            </h2>
            <p className="text-xl text-gray-400">Technologies que je maîtrise</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, items], idx) => (
              <div 
                key={category} 
                className="group bg-white/5 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/10 transition-all duration-500 border border-white/10 hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/20 transform hover:-translate-y-2"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl group-hover:scale-110 transition-transform">
                    <Code size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-white">{category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-lg text-sm font-medium border border-purple-500/30 hover:bg-purple-500/30 hover:scale-105 transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="relative py-24 px-4 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Expérience Professionnelle
            </h2>
            <p className="text-xl text-gray-400">Mon parcours professionnel</p>
          </div>
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div 
                key={index} 
                className="group bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-sm rounded-2xl p-8 hover:from-white/10 hover:to-white/15 transition-all duration-500 border border-white/10 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/20 transform hover:-translate-x-2"
              >
                <div className="flex items-start gap-6">
                  <div className="text-6xl group-hover:scale-110 transition-transform">
                    {exp.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                      <div>
                        <h3 className="text-3xl font-bold text-white mb-2">{exp.title}</h3>
                        <p className="text-xl text-blue-400 font-semibold">{exp.company}</p>
                      </div>
                      <div className="mt-2 md:mt-0 md:text-right">
                        <p className="text-purple-300 font-medium">{exp.period}</p>
                        <p className="text-gray-400">{exp.location}</p>
                      </div>
                    </div>
                    <p className="text-gray-300 mb-6 leading-relaxed text-lg">{exp.description}</p>
                    <div className="flex flex-wrap gap-3">
                      {exp.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-300 rounded-lg text-sm font-medium border border-blue-500/30 hover:scale-105 transition-transform"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Projets Réalisés
            </h2>
            <p className="text-xl text-gray-400">Mes réalisations concrètes</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div 
                key={index} 
                className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/10 transition-all duration-500 border border-white/10 hover:border-green-500/50 overflow-hidden transform hover:scale-105"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${project.color} rounded-bl-full opacity-20 group-hover:opacity-30 transition-opacity`} />
                
                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-bold text-white">{project.name}</h3>
                    <span className="px-4 py-1 bg-green-500/20 text-green-300 rounded-full text-xs font-semibold border border-green-500/30">
                      {project.type}
                    </span>
                  </div>
                  <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-white/10 text-gray-300 rounded-lg text-sm hover:bg-white/20 transition-all"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="relative py-24 px-4 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
              Formation & Certifications
            </h2>
            <p className="text-xl text-gray-400">Mon parcours académique</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {education.map((edu, index) => (
              <div 
                key={index} 
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-orange-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-orange-500/20 transform hover:-translate-y-2"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl">
                    <GraduationCap size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-2xl font-bold text-white mb-2">{edu.degree}</h4>
                    {edu.specialization && (
                      <p className="text-orange-400 font-medium mb-2">{edu.specialization}</p>
                    )}
                    <p className="text-gray-400">{edu.school}</p>
                  </div>
                </div>
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-white/10">
                  <span className="text-purple-300 font-medium">{edu.period}</span>
                  <span className="px-4 py-1 bg-green-500/20 text-green-300 rounded-full text-sm font-semibold border border-green-500/30">
                    {edu.mention}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
                <Award size={24} />
              </div>
              <h3 className="text-3xl font-bold text-white">Formations Complémentaires</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {formations.map((formation, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all border border-white/10 hover:border-purple-500/30 group"
                >
                  <span className="text-3xl group-hover:scale-110 transition-transform">{formation.icon}</span>
                  <p className="text-gray-300 leading-relaxed">{formation.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-3xl p-12 border border-purple-500/30 shadow-2xl">
            <Rocket className="w-16 h-16 mx-auto mb-6 text-purple-400 animate-bounce" />
            <h2 className="text-5xl font-bold text-white mb-6">
              Travaillons Ensemble
            </h2>
            <p className="text-xl text-gray-300 mb-12 leading-relaxed">
              Je suis actuellement à la recherche d'opportunités pour mettre à profit mes compétences 
              et contribuer à des projets innovants. Discutons de votre prochain projet !
            </p>
            <div className="flex flex-wrap justify-center gap-6 mb-12">
              <a
                href="mailto:ahlembouguerra@outlook.fr"
                className="group px-10 py-5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 flex items-center gap-3 transform hover:scale-110"
              >
                <Mail size={24} />
                Me Contacter
                <ExternalLink size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="tel:50441465"
                className="px-10 py-5 bg-white/10 backdrop-blur-sm rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 flex items-center gap-3 border border-white/20 transform hover:scale-110"
              >
                <Phone size={24} />
                Appeler
              </a>
            </div>
            
            <div className="pt-8 border-t border-white/20">
              <p className="text-gray-300 text-lg">
                <span className="font-semibold text-purple-300">Langues :</span> Arabe (natif) • Français (courant) • Anglais (professionnel)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-4 bg-black/40 backdrop-blur-sm border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 text-lg">© 2025 Ahlem Bouguerra. Tous droits réservés.</p>
          <p className="mt-2 text-gray-500">Développeuse Full Stack | Promotion 2025</p>
          <p className="mt-4 text-sm text-purple-400">Conçu avec 💜 et beaucoup de café ☕</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .animate-spin-slow {
          animation: spin 20s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}