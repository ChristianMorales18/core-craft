import React, { useState, useEffect } from 'react';
import { Printer, Package, Droplet, ShoppingCart, Phone, Mail, MapPin, Wrench, Award, Users, ChevronLeft, ChevronRight, Menu, X, CheckCircle, Monitor, Cpu, Mouse, Keyboard, HardDrive, MessageCircle } from 'lucide-react';

export default function CoreCraftLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [formData, setFormData] = useState({ nombre: '', email: '', telefono: '', mensaje: '' });

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Altura del navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setMenuOpen(false); // Cerrar menú móvil después de click
    }
  };

  const slides = [
    {
      titulo: 'Soluciones Tecnológicas Completas',
      subtitulo: 'Soporte técnico especializado, periféricos de última generación y suministros de impresión para tu negocio',
      color: 'from-red-600 to-red-800',
      icon: Cpu,
      features: ['Instalación y configuración', 'Soporte remoto disponible', 'Garantía extendida']
    },
    {
      titulo: 'Tintas y Tóners Premium',
      subtitulo: 'Suministros originales y compatibles certificados para todas las marcas del mercado',
      color: 'from-rose-600 to-rose-800',
      icon: Droplet,
      features: ['Originales certificados', 'Compatibles de calidad', 'Entrega en 24-48hrs']
    },
    {
      titulo: 'Soporte Técnico Profesional',
      subtitulo: 'Mantenimiento preventivo, reparación y optimización de tus equipos informáticos',
      color: 'from-red-700 to-red-900',
      icon: Wrench,
      features: ['Técnicos certificados', 'Diagnóstico gratuito', 'Servicio a domicilio']
    }
  ];

  const marcas = [
    'HP', 'Canon', 'Epson', 'Brother', 'Samsung', 'Xerox', 'Logitech', 'Dell'
  ];

  const servicios = [
    {
      icon: Wrench,
      titulo: 'Soporte Técnico',
      descripcion: 'Instalación, mantenimiento y reparación de equipos informáticos y de impresión',
      items: ['Instalación de equipos', 'Mantenimiento preventivo', 'Reparaciones especializadas']
    },
    {
      icon: Monitor,
      titulo: 'Venta de Periféricos',
      descripcion: 'Amplio catálogo de accesorios y periféricos para computadoras',
      items: ['Teclados y mouse', 'Monitores y pantallas', 'Discos duros y memorias']
    },
    {
      icon: Droplet,
      titulo: 'Tintas y Tóners',
      descripcion: 'Suministros de impresión originales y compatibles para todas las marcas',
      items: ['Tintas originales', 'Tóners compatibles', 'Cartuchos recargables']
    }
  ];

  const razones = [
    {
      icon: Award,
      titulo: 'Experiencia Comprobada',
      descripcion: 'Años de trayectoria en soluciones tecnológicas'
    },
    {
      icon: CheckCircle,
      titulo: 'Garantía Total',
      descripcion: 'Respaldamos todos nuestros productos y servicios'
    },
    {
      icon: Users,
      titulo: 'Atención Personalizada',
      descripcion: 'Asesoría técnica especializada para tu negocio'
    },
    {
      icon: Package,
      titulo: 'Entrega Rápida',
      descripcion: 'Envío express y servicio a domicilio'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const handleSubmit = () => {
    if (formData.nombre && formData.email && formData.telefono && formData.mensaje) {
      alert('¡Gracias por contactarnos! Te llamaremos pronto para atenderte.');
      setFormData({ nombre: '', email: '', telefono: '', mensaje: '' });
    } else {
      alert('Por favor completa todos los campos');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Global Smooth Scroll Style */}
      <style>{`
        html {
          scroll-behavior: smooth;
        }
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/50767890123?text=Hola%20Core%20Craft,%20necesito%20información%20sobre%20sus%20servicios" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition transform hover:scale-110 animate-bounce"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
      </a>

      {/* Navigation */}
      <nav className="bg-white shadow-lg fixed w-full z-50 top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Cpu className="w-8 h-8 text-red-600" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-600 rounded-full"></div>
              </div>
              <span className="text-xl sm:text-2xl font-bold text-gray-800">Core Craft</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              <button onClick={() => scrollToSection('inicio')} className="text-gray-700 hover:text-red-600 transition font-medium text-base lg:text-lg">Inicio</button>
              <button onClick={() => scrollToSection('servicios')} className="text-gray-700 hover:text-red-600 transition font-medium text-base lg:text-lg">Servicios</button>
              <button onClick={() => scrollToSection('marcas')} className="text-gray-700 hover:text-red-600 transition font-medium text-base lg:text-lg">Marcas</button>
              <button onClick={() => scrollToSection('nosotros')} className="text-gray-700 hover:text-red-600 transition font-medium text-base lg:text-lg">Nosotros</button>
              <button onClick={() => scrollToSection('contacto')} className="bg-red-600 text-white px-5 lg:px-6 py-2.5 lg:py-3 rounded-lg hover:bg-red-700 transition font-medium text-base lg:text-lg">Contacto</button>
            </div>

            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2">
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-white border-t shadow-lg">
            <div className="px-4 py-4 space-y-3">
              <button onClick={() => scrollToSection('inicio')} className="block w-full text-left text-gray-700 hover:text-red-600 py-2 font-medium text-lg">Inicio</button>
              <button onClick={() => scrollToSection('servicios')} className="block w-full text-left text-gray-700 hover:text-red-600 py-2 font-medium text-lg">Servicios</button>
              <button onClick={() => scrollToSection('marcas')} className="block w-full text-left text-gray-700 hover:text-red-600 py-2 font-medium text-lg">Marcas</button>
              <button onClick={() => scrollToSection('nosotros')} className="block w-full text-left text-gray-700 hover:text-red-600 py-2 font-medium text-lg">Nosotros</button>
              <button onClick={() => scrollToSection('contacto')} className="block w-full bg-red-600 text-white px-4 py-3 rounded-lg text-center font-medium text-lg">Contacto</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Carousel - Split Screen Design */}
      <section id="inicio" className="relative h-screen mt-16 sm:mt-20 overflow-hidden">
        <div className="absolute inset-0">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className={`w-full h-full bg-gradient-to-br ${slide.color}`}>
                <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8">
                  <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 h-full items-center py-12">
                    
                    {/* Left Side - Content */}
                    <div className="text-white space-y-6 lg:space-y-8 z-10">
                      <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                        {slide.titulo}
                      </h1>
                      
                      <p className="text-lg sm:text-xl lg:text-2xl opacity-90 leading-relaxed">
                        {slide.subtitulo}
                      </p>

                      {/* Features List */}
                      <div className="space-y-3">
                        {slide.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-3">
                            <div className="bg-white bg-opacity-20 p-1.5 rounded-full">
                              <CheckCircle className="w-5 h-5" />
                            </div>
                            <span className="text-base lg:text-lg font-medium">{feature}</span>
                          </div>
                        ))}
                      </div>
                      
                      <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <button 
                          onClick={() => scrollToSection('contacto')} 
                          className="bg-white text-red-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg hover:bg-gray-100 transition transform hover:scale-105 inline-flex items-center justify-center gap-2 shadow-xl"
                        >
                          <Phone className="w-5 h-5" />
                          Contáctanos Ahora
                        </button>
                        <button 
                          onClick={() => scrollToSection('servicios')} 
                          className="bg-transparent border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg hover:bg-white hover:text-red-600 transition inline-flex items-center justify-center gap-2"
                        >
                          Ver Servicios
                        </button>
                      </div>
                    </div>

                    {/* Right Side - Visual Element */}
                    <div className="hidden lg:flex items-center justify-center relative">
                      <div className="relative w-full max-w-md">
                        {/* Decorative circles */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl animate-pulse"></div>
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
                        
                        {/* Icon Display */}
                        <div className="relative bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-12 border border-white border-opacity-20 shadow-2xl">
                          <slide.icon className="w-full h-full text-white opacity-90" strokeWidth={1.5} />
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button 
          onClick={prevSlide} 
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-sm text-white p-3 rounded-full transition z-20"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button 
          onClick={nextSlide} 
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-sm text-white p-3 rounded-full transition z-20"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide ? 'bg-white w-8' : 'bg-white bg-opacity-50 w-2'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Servicios Section */}
      <section id="servicios" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Nuestros Servicios</h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">Soluciones tecnológicas integrales para tu negocio</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {servicios.map((servicio, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
                <div className="bg-red-600 w-14 h-14 lg:w-16 lg:h-16 rounded-xl flex items-center justify-center mb-4 lg:mb-6">
                  <servicio.icon className="w-7 h-7 lg:w-8 lg:h-8 text-white" />
                </div>
                <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-3">{servicio.titulo}</h3>
                <p className="text-gray-600 mb-4 text-sm lg:text-base leading-relaxed">{servicio.descripcion}</p>
                <ul className="space-y-2">
                  {servicio.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm lg:text-base text-gray-700">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marcas Section */}
      <section id="marcas" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Marcas que Trabajamos</h2>
            <p className="text-lg sm:text-xl text-gray-600">Productos de las marcas líderes del mercado</p>
          </div>
          
          <div className="relative">
            <div className="flex animate-scroll">
              {[...marcas, ...marcas].map((marca, idx) => (
                <div key={idx} className="flex-shrink-0 w-48 mx-4">
                  <div className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 rounded-xl p-8 flex items-center justify-center hover:border-red-500 hover:shadow-lg transition h-32">
                    <span className="text-2xl font-bold text-gray-800">{marca}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 sm:mt-16 bg-red-50 rounded-2xl p-6 sm:p-8 lg:p-12 text-center">
            <p className="text-base sm:text-lg lg:text-xl text-gray-700 mb-4">
              <span className="font-bold text-red-600">¿No encuentras lo que buscas?</span> Contáctanos, trabajamos con muchas más opciones
            </p>
            <button onClick={() => scrollToSection('contacto')} className="inline-block bg-red-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold hover:bg-red-700 transition">
              Consultar Disponibilidad
            </button>
          </div>
        </div>
      </section>

      {/* Por Qué Elegirnos */}
      <section id="nosotros" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-red-600 to-rose-700 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">¿Por Qué Core Craft?</h2>
            <p className="text-lg sm:text-xl opacity-90 max-w-3xl mx-auto">Tu socio tecnológico de confianza</p>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
            {razones.map((razon, idx) => (
              <div key={idx} className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 sm:p-8 hover:bg-opacity-20 transition">
                <razon.icon className="w-12 h-12 sm:w-14 sm:h-14 mb-4" />
                <h3 className="text-xl sm:text-2xl font-bold mb-3">{razon.titulo}</h3>
                <p className="text-base sm:text-lg opacity-90">{razon.descripcion}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 sm:mt-16 text-center">
            <h3 className="text-2xl sm:text-3xl font-bold mb-6">Clientes satisfechos en toda Panamá</h3>
            <button onClick={() => scrollToSection('contacto')} className="inline-block bg-white text-red-600 px-8 sm:px-10 py-4 sm:py-5 rounded-lg font-bold text-base sm:text-lg hover:bg-gray-100 transition transform hover:scale-105">
              ¡Únete a Ellos!
            </button>
          </div>
        </div>
      </section>

      {/* Contacto Section */}
      <section id="contacto" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">¡Contáctanos!</h2>
            <p className="text-lg sm:text-xl text-gray-600">Estamos listos para ayudarte</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Información de Contacto</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-red-100 p-3 rounded-lg">
                    <Phone className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-lg">Llámanos</p>
                    <p className="text-gray-600 text-lg">+507 6789-0123</p>
                    <p className="text-sm text-gray-500">Lun - Vie: 8:00 AM - 6:00 PM</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-red-100 p-3 rounded-lg">
                    <Mail className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-lg">Email</p>
                    <p className="text-gray-600">ventas@corecraft.com</p>
                    <p className="text-gray-600">soporte@corecraft.com</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-red-100 p-3 rounded-lg">
                    <MapPin className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-lg">Ubicación</p>
                    <p className="text-gray-600">San Miguelito, Panamá</p>
                    <p className="text-sm text-gray-500">Servicio a domicilio disponible</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-red-600 rounded-2xl p-6 sm:p-8 shadow-lg">
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6">Solicita una Cotización</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Nombre Completo *</label>
                  <input
                    type="text"
                    value={formData.nombre}
                    onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white text-gray-900"
                    placeholder="Tu nombre"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white text-gray-900"
                    placeholder="tu@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">Teléfono *</label>
                  <input
                    type="tel"
                    value={formData.telefono}
                    onChange={(e) => setFormData({...formData, telefono: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white text-gray-900"
                    placeholder="+507 0000-0000"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-white mb-2">¿Qué necesitas? *</label>
                  <textarea
                    value={formData.mensaje}
                    onChange={(e) => setFormData({...formData, mensaje: e.target.value})}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white text-gray-900"
                    placeholder="Cuéntanos qué producto o servicio necesitas..."
                  />
                </div>
                
                <button 
                  onClick={handleSubmit}
                  className="w-full bg-white text-red-600 px-6 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Enviar Solicitud
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300 pt-12 pb-8 px-6 sm:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10 border-b border-gray-800 pb-10">
          
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative">
                <Cpu className="w-8 h-8 text-red-500" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
              </div>
              <span className="text-2xl font-bold text-white">Core Craft</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Expertos en soluciones tecnológicas, periféricos y suministros de impresión.  
              Calidad, rapidez y confianza para tu negocio.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-3 text-sm">
              <li><button onClick={() => scrollToSection('inicio')} className="hover:text-red-400 transition">Inicio</button></li>
              <li><button onClick={() => scrollToSection('servicios')} className="hover:text-red-400 transition">Servicios</button></li>
              <li><button onClick={() => scrollToSection('marcas')} className="hover:text-red-400 transition">Marcas</button></li>
              <li><button onClick={() => scrollToSection('nosotros')} className="hover:text-red-400 transition">Nosotros</button></li>
              <li><button onClick={() => scrollToSection('contacto')} className="hover:text-red-400 transition">Contacto</button></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Contáctanos</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-red-400" /> +507 6789-0123
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-red-400" /> ventas@corecraft.com
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-red-400" /> San Miguelito, Panamá
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Síguenos</h3>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition" aria-label="Facebook">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 hover:bg-blue-400 flex items-center justify-center transition" aria-label="Twitter">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 hover:bg-pink-600 flex items-center justify-center transition" aria-label="Instagram">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 hover:bg-green-500 flex items-center justify-center transition" aria-label="WhatsApp">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="text-center text-gray-500 text-sm mt-8">
          © {new Date().getFullYear()} <span className="text-gray-300 font-medium">Core Craft</span>. Todos los derechos reservados.
        </div>
      </footer>
    </div>
  );
}