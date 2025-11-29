import React, { useState, useEffect } from 'react';
import { Printer, Package, Droplet, ShoppingCart, Phone, Mail, MapPin, Wrench, Award, Users, ChevronLeft, ChevronRight, Menu, X, CheckCircle } from 'lucide-react';

export default function SuministrosLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [formData, setFormData] = useState({ nombre: '', email: '', telefono: '', mensaje: '' });

  const slides = [
    {
      titulo: 'Tintas y Tóners de Calidad',
      subtitulo: 'Originales y compatibles para todas las marcas',
      color: 'from-blue-600 to-blue-800',
      icon: Droplet
    },
    {
      titulo: 'Soporte Técnico Especializado',
      subtitulo: 'Instalación, mantenimiento y reparación de equipos',
      color: 'from-purple-600 to-purple-800',
      icon: Wrench
    },
    {
      titulo: 'Entrega Rápida a Domicilio',
      subtitulo: 'Envío en 24-48 horas en toda Panamá',
      color: 'from-green-600 to-green-800',
      icon: Package
    }
  ];

  const marcas = [
    'HP', 'Canon', 'Epson', 'Brother', 'Samsung', 'Xerox', 'Ricoh', 'Kyocera'
  ];

  const servicios = [
    {
      icon: Droplet,
      titulo: 'Venta de Suministros',
      descripcion: 'Tintas, tóners y cartuchos originales y compatibles de todas las marcas principales',
      items: ['Tintas originales', 'Tóners compatibles', 'Cartuchos recargables']
    },
    {
      icon: Printer,
      titulo: 'Equipos de Impresión',
      descripcion: 'Impresoras, scanners y multifuncionales nuevos y reacondicionados',
      items: ['Impresoras láser', 'Multifuncionales', 'Scanners profesionales']
    },
    {
      icon: Wrench,
      titulo: 'Soporte Técnico',
      descripcion: 'Instalación, mantenimiento preventivo y correctivo de equipos de impresión',
      items: ['Instalación de equipos', 'Mantenimiento preventivo', 'Reparaciones']
    }
  ];

  const razones = [
    {
      icon: Award,
      titulo: 'Más de 10 años de experiencia',
      descripcion: 'Expertos en suministros y soporte técnico'
    },
    {
      icon: CheckCircle,
      titulo: 'Garantía en todos los productos',
      descripcion: 'Respaldamos la calidad de lo que vendemos'
    },
    {
      icon: Users,
      titulo: 'Atención personalizada',
      descripcion: 'Asesoría técnica antes y después de la compra'
    },
    {
      icon: Package,
      titulo: 'Entrega rápida',
      descripcion: 'Envío express en 24-48 horas'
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
      {/* Navigation */}
      <nav className="bg-white shadow-lg fixed w-full z-50 top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <Printer className="w-8 h-8 text-blue-600" />
              <span className="text-xl sm:text-2xl font-bold text-gray-800">SuministrosPro</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              <a href="#inicio" className="text-gray-700 hover:text-blue-600 transition font-medium text-base lg:text-lg">Inicio</a>
              <a href="#servicios" className="text-gray-700 hover:text-blue-600 transition font-medium text-base lg:text-lg">Servicios</a>
              <a href="#marcas" className="text-gray-700 hover:text-blue-600 transition font-medium text-base lg:text-lg">Marcas</a>
              <a href="#nosotros" className="text-gray-700 hover:text-blue-600 transition font-medium text-base lg:text-lg">Nosotros</a>
              <a href="#contacto" className="bg-blue-600 text-white px-5 lg:px-6 py-2.5 lg:py-3 rounded-lg hover:bg-blue-700 transition font-medium text-base lg:text-lg">Contacto</a>
            </div>

            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2">
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-white border-t shadow-lg">
            <div className="px-4 py-4 space-y-3">
              <a href="#inicio" className="block text-gray-700 hover:text-blue-600 py-2 font-medium text-lg">Inicio</a>
              <a href="#servicios" className="block text-gray-700 hover:text-blue-600 py-2 font-medium text-lg">Servicios</a>
              <a href="#marcas" className="block text-gray-700 hover:text-blue-600 py-2 font-medium text-lg">Marcas</a>
              <a href="#nosotros" className="block text-gray-700 hover:text-blue-600 py-2 font-medium text-lg">Nosotros</a>
              <a href="#contacto" className="block bg-blue-600 text-white px-4 py-3 rounded-lg text-center font-medium text-lg">Contacto</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Carousel */}
      <section id="inicio" className="relative h-screen mt-16 sm:mt-20 overflow-hidden">
        <div className="absolute inset-0">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className={`w-full h-full bg-gradient-to-br ${slide.color} flex items-center justify-center`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
                  <slide.icon className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mx-auto mb-6 sm:mb-8 opacity-90" />
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 px-4">
                    {slide.titulo}
                  </h1>
                  <p className="text-lg sm:text-xl md:text-2xl mb-8 sm:mb-12 opacity-90 px-4 max-w-3xl mx-auto">
                    {slide.subtitulo}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
                    <a href="#contacto" className="bg-white text-blue-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg hover:bg-gray-100 transition transform hover:scale-105 inline-flex items-center justify-center gap-2">
                      <Phone className="w-5 h-5" />
                      Llámanos Ahora
                    </a>
                    <a href="#servicios" className="bg-transparent border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg hover:bg-white hover:text-blue-600 transition inline-flex items-center justify-center gap-2">
                      Ver Servicios
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button onClick={prevSlide} className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-30 hover:bg-opacity-50 text-white p-2 sm:p-3 rounded-full transition">
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
        <button onClick={nextSlide} className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-30 hover:bg-opacity-50 text-white p-2 sm:p-3 rounded-full transition">
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition ${
                index === currentSlide ? 'bg-white w-6 sm:w-8' : 'bg-white bg-opacity-50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Servicios Section */}
      <section id="servicios" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">¿Qué Hacemos?</h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">Soluciones completas en suministros y soporte técnico para tu negocio</p>
          </div>
          
          <div className="grid grid-cols-3 gap-4 lg:gap-6">
            {servicios.map((servicio, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-4 lg:p-6 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
                <div className="bg-blue-600 w-12 h-12 lg:w-16 lg:h-16 rounded-xl flex items-center justify-center mb-4 lg:mb-6">
                  <servicio.icon className="w-6 h-6 lg:w-8 lg:h-8 text-white" />
                </div>
                <h3 className="text-lg lg:text-2xl font-bold text-gray-900 mb-2 lg:mb-3">{servicio.titulo}</h3>
                <p className="text-gray-600 mb-3 lg:mb-4 text-sm lg:text-base">{servicio.descripcion}</p>
                <ul className="space-y-1 lg:space-y-2">
                  {servicio.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs lg:text-base text-gray-700">
                      <CheckCircle className="w-4 h-4 lg:w-5 lg:h-5 text-green-500 flex-shrink-0" />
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
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">¿Con Qué Marcas Trabajamos?</h2>
            <p className="text-lg sm:text-xl text-gray-600">Suministros originales y compatibles para todas las marcas líderes</p>
          </div>
          
          <div className="relative">
            <div className="flex animate-scroll">
              {[...marcas, ...marcas].map((marca, idx) => (
                <div key={idx} className="flex-shrink-0 w-48 mx-4">
                  <div className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 rounded-xl p-8 flex items-center justify-center hover:border-blue-500 hover:shadow-lg transition h-32">
                    <span className="text-2xl font-bold text-gray-800">{marca}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <style>{`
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

          <div className="mt-12 sm:mt-16 bg-blue-50 rounded-2xl p-6 sm:p-8 lg:p-12 text-center">
            <p className="text-base sm:text-lg lg:text-xl text-gray-700 mb-4">
              <span className="font-bold text-blue-600">¿No encuentras tu marca?</span> Contáctanos, trabajamos con muchas más opciones
            </p>
            <a href="#contacto" className="inline-block bg-blue-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold hover:bg-blue-700 transition">
              Consultar Disponibilidad
            </a>
          </div>
        </div>
      </section>

      {/* Por Qué Elegirnos */}
      <section id="nosotros" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">¿Por Qué Elegirnos?</h2>
            <p className="text-lg sm:text-xl opacity-90 max-w-3xl mx-auto">Somos tu mejor opción en suministros y soporte técnico</p>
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
            <h3 className="text-2xl sm:text-3xl font-bold mb-6">Más de 500 clientes satisfechos en Panamá</h3>
            <a href="#contacto" className="inline-block bg-white text-blue-600 px-8 sm:px-10 py-4 sm:py-5 rounded-lg font-bold text-base sm:text-lg hover:bg-gray-100 transition transform hover:scale-105">
              ¡Únete a Ellos!
            </a>
          </div>
        </div>
      </section>

      {/* Contacto Section */}
      <section id="contacto" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">¡Contáctanos Ahora!</h2>
            <p className="text-lg sm:text-xl text-gray-600">Estamos listos para atenderte</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Información de Contacto</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Phone className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-lg">Llámanos</p>
                    <p className="text-gray-600 text-lg">+507 6789-0123</p>
                    <p className="text-sm text-gray-500">Lun - Vie: 8:00 AM - 6:00 PM</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Mail className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-lg">Email</p>
                    <p className="text-gray-600">ventas@suministrospro.com</p>
                    <p className="text-gray-600">soporte@suministrospro.com</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-lg">Ubicación</p>
                    <p className="text-gray-600">San Miguelito, Panamá</p>
                    <p className="text-sm text-gray-500">Servicio a domicilio disponible</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-green-600 rounded-2xl p-6 sm:p-8 shadow-lg">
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
                    placeholder="Cuéntanos qué suministros o servicio necesitas..."
                  />
                </div>
                
                <button 
                  onClick={handleSubmit}
                  className="w-full bg-white text-green-600 px-6 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition transform hover:scale-105 flex items-center justify-center gap-2"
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
    
    {/* Logo y descripción */}
    <div>
      <div className="flex items-center gap-3 mb-4">
        <Printer className="w-8 h-8 text-blue-500" />
        <span className="text-2xl font-bold text-white">SuministrosPro</span>
      </div>
      <p className="text-gray-400 text-sm leading-relaxed">
        Expertos en soluciones de impresión, suministros y soporte técnico.  
        Calidad, rapidez y confianza para tu negocio.
      </p>
    </div>

    {/* Enlaces rápidos */}
    <div>
      <h3 className="text-white font-semibold text-lg mb-4">Enlaces Rápidos</h3>
      <ul className="space-y-3 text-sm">
        <li><a href="#inicio" className="hover:text-blue-400 transition">Inicio</a></li>
        <li><a href="#servicios" className="hover:text-blue-400 transition">Servicios</a></li>
        <li><a href="#marcas" className="hover:text-blue-400 transition">Marcas</a></li>
        <li><a href="#nosotros" className="hover:text-blue-400 transition">Nosotros</a></li>
        <li><a href="#contacto" className="hover:text-blue-400 transition">Contacto</a></li>
      </ul>
    </div>

    {/* Información de contacto */}
    <div>
      <h3 className="text-white font-semibold text-lg mb-4">Contáctanos</h3>
      <ul className="space-y-3 text-sm">
        <li className="flex items-center gap-2">
          <Phone className="w-4 h-4 text-blue-400" /> +507 6789-0123
        </li>
        <li className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-blue-400" /> ventas@suministrospro.com
        </li>
        <li className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-blue-400" /> San Miguelito, Panamá
        </li>
      </ul>
    </div>

    {/* Redes sociales */}
    <div>
      <h3 className="text-white font-semibold text-lg mb-4">Síguenos</h3>
      <div className="flex items-center gap-4">
        <a href="#" className="w-9 h-9 rounded-full bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition">
          <i className="fab fa-facebook-f text-white"></i>
        </a>
        <a href="#" className="w-9 h-9 rounded-full bg-gray-800 hover:bg-blue-400 flex items-center justify-center transition">
          <i className="fab fa-twitter text-white"></i>
        </a>
        <a href="#" className="w-9 h-9 rounded-full bg-gray-800 hover:bg-pink-500 flex items-center justify-center transition">
          <i className="fab fa-instagram text-white"></i>
        </a>
        <a href="#" className="w-9 h-9 rounded-full bg-gray-800 hover:bg-green-500 flex items-center justify-center transition">
          <i className="fab fa-whatsapp text-white"></i>
        </a>
      </div>
    </div>
  </div>

  {/* Créditos */}
  <div className="text-center text-gray-500 text-sm mt-8">
    © {new Date().getFullYear()} <span className="text-gray-300 font-medium">SuministrosPro</span>. Todos los derechos reservados.
  </div>
</footer>
    </div>
  );
}