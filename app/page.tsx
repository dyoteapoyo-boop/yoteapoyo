'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Calendar,
  Clock,
  Heart,
  CheckCircle2,
  MessageCircle,
  User,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  MapPin,
  Mail,
  Phone,
  CreditCard,
  ArrowRight,
  Star,
  Award,
  BookOpen,
  Menu,
  X,
  Check,
  Compass,
  Smile,
  Sliders,
  ExternalLink,
  Info,
  Sun
} from 'lucide-react';

// Hero slides with ultra-luminous natural lighting, gentle smiles, and peaceful sunny spaces
const HERO_SLIDES = [
  {
    id: 1,
    title: 'Un espacio de calma, comprensión y alegría donde tu bienestar florece',
    subtitle:
      'Acompañamiento psicológico respetuoso y especializado en neurodivergencia (TEA/EA), infancia, jóvenes y adultos. Sesiones personalizadas a tu propio ritmo en La Serena y online.',
    tag: '• ATENCIÓN PRESENCIAL EN LA SERENA Y ONLINE PARA TODO CHILE',
    image:
      'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=2000&q=85',
    alt: 'Espacio de consulta psicológica bañado en luz natural suave y acogedora',
    ctaPrimary: 'Agendar Consulta',
    ctaSecondary: 'Conocer Filosofía',
  },
  {
    id: 2,
    title: 'Psicoterapia neuroafirmativa: comprendiendo tu forma única de sentir',
    subtitle:
      'Evaluación clínica y acompañamiento respetuoso para personas dentro del espectro autista y sus familias. Sin juicios, con validación plena y bienestar cotidiano.',
    tag: '• ESPECIALIDAD EN ESPECTRO AUTISTA (TEA / EA)',
    image:
      'https://images.unsplash.com/photo-1516585427167-9f4af9627e6c?auto=format&fit=crop&w=2000&q=85',
    alt: 'Ambiente sereno y reconfortante iluminado por la luz del sol',
    ctaPrimary: 'Agendar Sesión TEA',
    ctaSecondary: 'Conocer Filosofía',
  },
  {
    id: 3,
    title: 'Herramientas cálidas para regular la ansiedad y reconectar contigo',
    subtitle:
      'Aprende a gestionar el estrés cotidiano, sanar heridas emocionales y construir una relación compasiva, dulce y segura contigo misma/o.',
    tag: '• PSICOTERAPIA JÓVENES Y ADULTOS',
    image:
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=2000&q=85',
    alt: 'Naturaleza luminosa y pacífica que transmite serenidad y bienestar',
    ctaPrimary: 'Consultar Horarios',
    ctaSecondary: 'Conocer Filosofía',
  },
];

// 4 Integrated Areas of Support (Informative in main page, no price clutter)
const SUPPORT_AREAS = [
  {
    id: 'tea-neurodivergencia',
    title: 'Acompañamiento Neuroafirmativo en TEA / EA',
    subtitle: 'Infancia, juventud y diagnóstico tardío en personas adultas.',
    icon: Compass,
    description:
      'Validación de la vivencia autista, identificación del perfil sensorial y comunicativo, comprensión del camuflaje o masking y prevención activa del agotamiento.',
    points: [
      'Acomodaciones sensoriales y autorregulación',
      'Validación del estilo cognitivo individual',
      'Acompañamiento a personas adultas recién diagnosticadas',
    ],
    tagText: 'Enfoque Neuroafirmativo',
    cardBg: 'bg-[#F9E9E0]',
  },
  {
    id: 'psicoterapia-infantil',
    title: 'Psicoterapia Infantil & Orientación Familiar',
    subtitle: 'Espacio lúdico y seguro para el desarrollo socioemocional.',
    icon: Heart,
    description:
      'Intervención respetuosa centrada en el juego, canalización de emociones y sesiones de orientación a madres y padres para resolver dudas cotidianas.',
    points: [
      'Manejo de sobrecargas y desregulaciones',
      'Articulación con colegios y redes de apoyo',
      'Pautas claras y aplicables para la crianza respetuosa',
    ],
    tagText: 'Crianza & Apego Seguro',
    cardBg: 'bg-[#F3ECE3]',
  },
  {
    id: 'ansiedad-autoestima',
    title: 'Ansiedad, Regulación Emocional & Autoestima',
    subtitle: 'Psicoterapia individual para jóvenes y adultos.',
    icon: Smile,
    description:
      'Abordaje clínico de cuadros ansiosos, sobrepensamiento, agotamiento vital y fortalecimiento de la autocompasión y la seguridad personal.',
    points: [
      'Estrategias de regulación somática y mental',
      'Desactivación de la autocrítica destructiva',
      'Límites interpersonales sanos y asertivos',
    ],
    tagText: 'Bienestar Emocional',
    cardBg: 'bg-[#FAF2EB]',
  },
  {
    id: 'evaluacion-diagnostica',
    title: 'Evaluaciones Clínicas & Orientación Diagnóstica',
    subtitle: 'Aclaración comprensiva y respetuosa del perfil clínico.',
    icon: BookOpen,
    description:
      'Proceso estructurado de entrevistas clínicas y exploración cualitativa para despejar dudas, generar informes formales o facilitar adaptaciones.',
    points: [
      'Entrevistas en profundidad y revisión biográfica',
      'Informe clínico detallado y comprensible',
      'Sesión de devolución para orientar pasos futuros',
    ],
    tagText: 'Informe Comprensivo',
    cardBg: 'bg-[#F8F4EE]',
  },
];

// Testimonials data with warm pastel touches
const TESTIMONIALS = [
  {
    id: 1,
    name: 'Camila Morales',
    role: 'Paciente Adulta (Diagnóstico Tardío TEA)',
    location: 'Atención Online (Santiago)',
    text: 'Llegar a la consulta de Daniela fue un respiro después de años sintiéndome incomprendida. Su mirada neuroafirmativa me ayudó a quitarme la culpa del masking y entender mis sobrecargas sensoriales. Es una profesional excepcionalmente cálida.',
    rating: 5,
    verified: true,
  },
  {
    id: 2,
    name: 'Rodrigo & Marcela',
    role: 'Padres de Mateo (7 años)',
    location: 'Atención Presencial (La Serena)',
    text: 'Las sesiones de orientación a padres nos dieron la tranquilidad y herramientas que tanto necesitábamos para acompañar a nuestro hijo en su colegio. La consulta en La Serena es un lugar precioso, tranquilo y muy seguro.',
    rating: 5,
    verified: true,
  },
  {
    id: 3,
    name: 'Ignacio Valenzuela',
    role: 'Paciente Individual (Ansiedad y Autoestima)',
    location: 'Atención Presencial (La Serena)',
    text: 'Valoro mucho que Daniela no impone ni juzga, sino que te acompaña a encontrar tus propias respuestas a tu propio ritmo. Los reembolsos con mi Isapre mediante la boleta han funcionado sin ningún problema.',
    rating: 5,
    verified: true,
  },
];

// Transparent Rates shown inside the booking modal
const SERVICE_OPTIONS = [
  {
    id: 'individual-online',
    name: 'Sesión Clínica Individual (Online)',
    price: 35000,
    formattedPrice: '$35.000 CLP',
    duration: '50 minutos',
    modality: 'Online (Google Meet)',
    description:
      'Atención psicológica personalizada por videollamada segura. Ideal para pacientes de todo Chile o con preferencia por su propio entorno.',
    included: [
      'Boleta de honorarios para reembolso Fonasa/Isapres',
      'Enlace privado y seguro de Google Meet',
      'Material digital complementario de autorregulación',
    ],
  },
  {
    id: 'individual-presencial',
    name: 'Sesión Clínica Individual (Presencial La Serena)',
    price: 40000,
    formattedPrice: '$40.000 CLP',
    duration: '50 minutos',
    modality: 'Presencial (La Serena)',
    description:
      'Atención en consulta física ubicada en Sector San Joaquín / Av. Cuatro Esquinas. Espacio sensorialmente protegido, luminoso y acogedor.',
    included: [
      'Boleta de honorarios para reembolso Fonasa/Isapres',
      'Entorno con luz suave natural y control de ruidos',
      'Estacionamiento de fácil acceso',
    ],
  },
  {
    id: 'orientacion-familiar',
    name: 'Orientación a Familias & Crianza Respetuosa',
    price: 45000,
    formattedPrice: '$45.000 CLP',
    duration: '60 minutos',
    modality: 'Presencial u Online',
    description:
      'Sesión de trabajo orientada a madres, padres o cuidadores para pautas de crianza, adaptaciones escolares y manejo de sobrecargas.',
    included: [
      'Boleta de honorarios para reembolso',
      'Pautas prácticas y acuerdos familiares por escrito',
      'Coordinación directa con equipo escolar si se requiere',
    ],
  },
  {
    id: 'evaluacion-diagnostica',
    name: 'Evaluación Diagnóstica Neuroafirmativa',
    price: 50000,
    formattedPrice: '$50.000 CLP',
    duration: '60 minutos',
    modality: 'Presencial u Online',
    description:
      'Sesión de evaluación cualitativa estructurada, exploración de perfil neurodivergente y elaboración de informe clínico formal.',
    included: [
      'Entrevistas clínicas en profundidad',
      'Informe clínico comprensivo emitido por profesional SIS',
      'Sesión de devolución y resolución de dudas',
    ],
  },
];

export default function HomePage() {
  // Navigation & Interactive States
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  // Booking Modal States
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string>('individual-online');
  const [selectedModality, setSelectedModality] = useState<'online' | 'presencial'>('online');
  const [selectedDate, setSelectedDate] = useState<string>('2026-08-26');
  const [selectedTime, setSelectedTime] = useState<string>('11:00');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'webpay' | 'mercadopago' | 'transferencia'>('webpay');
  const [bookingStep, setBookingStep] = useState<1 | 2 | 3>(1); // 1: Service & Time, 2: Patient Info & Payment, 3: Success

  // Form State
  const [patientForm, setPatientForm] = useState({
    name: '',
    email: '',
    phone: '',
    rut: '',
    reason: '',
    sensoryNeeds: '',
    isFirstTime: true,
  });

  // Carousel Auto-play effect
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  // Open booking modal helper
  const handleOpenBooking = (serviceId?: string) => {
    if (serviceId) {
      setSelectedServiceId(serviceId);
      const s = SERVICE_OPTIONS.find((opt) => opt.id === serviceId);
      if (s) {
        if (s.id.includes('presencial')) setSelectedModality('presencial');
        else if (s.id.includes('online')) setSelectedModality('online');
      }
    }
    setBookingStep(1);
    setIsBookingModalOpen(true);
  };

  const handleBookingNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (bookingStep === 1) {
      setBookingStep(2);
    } else if (bookingStep === 2) {
      setBookingStep(3);
    }
  };

  // Calendar dates generator for modal widget
  const calendarDays = [
    { day: 'Lun', date: '25', fullDate: '2026-08-25', available: true },
    { day: 'Mar', date: '26', fullDate: '2026-08-26', available: true },
    { day: 'Mié', date: '27', fullDate: '2026-08-27', available: true },
    { day: 'Jue', date: '28', fullDate: '2026-08-28', available: false },
    { day: 'Vie', date: '29', fullDate: '2026-08-29', available: true },
    { day: 'Sáb', date: '30', fullDate: '2026-08-30', available: true },
  ];

  const availableHours =
    selectedModality === 'presencial'
      ? ['10:00', '11:15', '15:30', '17:00', '18:15']
      : ['09:00', '10:30', '12:00', '16:00', '17:30', '19:00'];

  const currentSelectedService =
    SERVICE_OPTIONS.find((s) => s.id === selectedServiceId) || SERVICE_OPTIONS[0];

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#3D342F] font-sans antialiased selection:bg-[#F8D7C9] selection:text-[#3D342F]">
      {/* ------------------------------------------------------------- */}
      {/* 1. TOP ANNOUNCEMENT BAR & HEADER DE NAVEGACIÓN LUMINOSO */}
      {/* ------------------------------------------------------------- */}
      <div
        id="top-notification"
        className="bg-[#F8D7C9] text-[#3D342F] text-xs sm:text-sm py-2 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2 border-b border-[#F5C4B3]/40"
      >
        <Sparkles className="w-4 h-4 text-[#E8C58D] shrink-0" />
        <span>
          <strong>Atención Presencial en La Serena</strong> y <strong>Online para todo Chile</strong> • Registro SIS N° 922866 • Boletas Reembolsables
        </span>
      </div>

      <header
        id="main-header"
        className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#F3ECE3] transition-all shadow-xs"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo Brand */}
          <a
            id="brand-logo"
            href="#inicio"
            className="flex items-center gap-3.5 group focus:outline-none focus:ring-2 focus:ring-[#F5C4B3] rounded-2xl p-1"
          >
            <div className="w-11 h-11 rounded-2xl bg-[#F8D7C9] flex items-center justify-center text-[#3D342F] shadow-xs group-hover:bg-[#F5C4B3] transition-colors border border-[#F5C4B3]/50">
              <Heart className="w-5 h-5 text-[#3D342F] fill-[#3D342F]/20" />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-serif-title text-2xl font-bold tracking-tight text-[#3D342F]">
                  Yo Te Apoyo
                </span>
                <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full bg-[#F3ECE3] text-[#3D342F] border border-[#E8C58D]/40">
                  TEA / EA
                </span>
              </div>
              <p className="text-xs text-[#3D342F]/75 font-medium tracking-wide">
                Psicología Clínica & Acompañamiento
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            id="desktop-nav"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-[#3D342F]/80"
          >
            <a href="#inicio" className="hover:text-[#3D342F] hover:underline decoration-[#F5C4B3] decoration-2 underline-offset-4 transition-all">
              Inicio
            </a>
            <a href="#filosofia" className="hover:text-[#3D342F] hover:underline decoration-[#F5C4B3] decoration-2 underline-offset-4 transition-all">
              Filosofía
            </a>
            <a href="#sobre-daniela" className="hover:text-[#3D342F] hover:underline decoration-[#F5C4B3] decoration-2 underline-offset-4 transition-all">
              Sobre Daniela
            </a>
            <a href="#proceso" className="hover:text-[#3D342F] hover:underline decoration-[#F5C4B3] decoration-2 underline-offset-4 transition-all">
              Cómo Funciona
            </a>
            <a href="#testimonios" className="hover:text-[#3D342F] hover:underline decoration-[#F5C4B3] decoration-2 underline-offset-4 transition-all">
              Testimonios
            </a>
          </nav>

          {/* Header Action Button */}
          <div className="hidden md:flex items-center gap-3.5">
            <a
              id="whatsapp-header-btn"
              href="https://wa.me/56987654321?text=Hola%20Daniela,%20me%20gustar%C3%ADa%20consultar%20por%20una%20sesi%C3%B3n%20en%20Yo%20Te%20Apoyo"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-2xl text-[#3D342F]/80 hover:text-[#25D366] hover:bg-[#F3ECE3]/60 transition-colors"
              title="Escríbenos por WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            <button
              id="header-cta-btn"
              onClick={() => handleOpenBooking()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F5C4B3] hover:bg-[#F8D7C9] text-[#3D342F] font-bold text-sm shadow-sm hover:shadow-md transition-all active:scale-95 cursor-pointer border border-[#F5C4B3]"
            >
              <Calendar className="w-4 h-4 text-[#3D342F]" />
              <span>Agendar Sesión</span>
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="header-mobile-book-btn"
              onClick={() => handleOpenBooking()}
              className="px-3.5 py-1.5 rounded-full bg-[#F5C4B3] text-[#3D342F] text-xs font-bold flex items-center gap-1.5 shadow-xs border border-[#F5C4B3]"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Agendar</span>
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#3D342F] hover:bg-[#F3ECE3] focus:outline-none"
              aria-label="Abrir menú de navegación"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="md:hidden bg-[#FAF8F5] border-b border-[#F3ECE3] px-5 pt-3 pb-6 space-y-3 shadow-lg animate-in slide-in-from-top duration-200"
          >
            <a
              href="#inicio"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-[#3D342F] hover:text-[#3D342F]"
            >
              Inicio
            </a>
            <a
              href="#filosofia"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-[#3D342F]"
            >
              Filosofía & Áreas de Apoyo
            </a>
            <a
              href="#sobre-daniela"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-[#3D342F]"
            >
              Sobre Daniela Romero
            </a>
            <a
              href="#proceso"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-[#3D342F]"
            >
              Proceso de Reserva en 3 Pasos
            </a>
            <a
              href="#testimonios"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-[#3D342F]"
            >
              Testimonios de Pacientes
            </a>
            <div className="pt-4 border-t border-[#F3ECE3] flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleOpenBooking();
                }}
                className="w-full py-3 rounded-full bg-[#F5C4B3] text-[#3D342F] font-bold text-center flex items-center justify-center gap-2 shadow-xs border border-[#F5C4B3]"
              >
                <Calendar className="w-5 h-5" />
                <span>Reservar Cita Ahora</span>
              </button>
              <a
                href="https://wa.me/56987654321?text=Hola%20Daniela,%20me%20gustar%C3%ADa%20consultar%20por%20una%20sesi%C3%B3n"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-full bg-[#25D366]/15 text-[#1b7e3e] text-sm font-bold text-center flex items-center justify-center gap-2 border border-[#25D366]/30"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>Hablemos por WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="main-content">
        {/* ------------------------------------------------------------- */}
        {/* 2. HERO ULTRA LUMINOSO CON CARRUSEL DE ALEGRÍA Y CALMA */}
        {/* ------------------------------------------------------------- */}
        <section id="inicio" className="relative bg-[#FAF8F5] text-[#3D342F] overflow-hidden border-b border-[#F3ECE3]">
          {/* Carousel Container */}
          <div className="relative min-h-[580px] sm:min-h-[640px] lg:min-h-[680px] flex items-center">
            {HERO_SLIDES.map((slide, index) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  activeSlide === index ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                {/* Background Image with warm high-key natural illumination */}
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  className="object-cover object-center transform scale-105 transition-transform duration-10000 opacity-35"
                  referrerPolicy="no-referrer"
                />
                {/* High-Key Light Translucent Layer ensuring 100% legibility */}
                <div className="absolute inset-0 bg-[#FAF8F5]/85 backdrop-blur-[2px]" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5] via-[#FAF8F5]/90 to-transparent" />
              </div>
            ))}

            {/* Slide Content (Clean charcoal text on ultra-soft luminous canvas) */}
            <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full">
              <div className="max-w-3xl space-y-6">
                {/* Floating pill badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F8D7C9]/80 border border-[#F5C4B3] text-[#3D342F] text-xs sm:text-sm font-bold tracking-wide uppercase shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-[#E8C58D] animate-pulse" />
                  <span>{HERO_SLIDES[activeSlide].tag}</span>
                </div>

                {/* Main Heading */}
                <h1 className="font-serif-title text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.15] text-[#3D342F] tracking-tight">
                  {HERO_SLIDES[activeSlide].title}
                </h1>

                {/* Subtitle */}
                <p className="text-base sm:text-xl text-[#3D342F]/85 font-normal leading-relaxed max-w-2xl">
                  {HERO_SLIDES[activeSlide].subtitle}
                </p>

                {/* Action Buttons */}
                <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <button
                    id="hero-primary-cta"
                    onClick={() => handleOpenBooking()}
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#F5C4B3] hover:bg-[#F8D7C9] text-[#3D342F] font-bold text-base shadow-sm hover:shadow-md transition-all active:scale-95 cursor-pointer border border-[#F5C4B3]"
                  >
                    <Calendar className="w-5 h-5 text-[#3D342F]" />
                    <span>{HERO_SLIDES[activeSlide].ctaPrimary}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    id="hero-secondary-cta"
                    href="#filosofia"
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white hover:bg-[#F3ECE3] border border-[#F3ECE3] text-[#3D342F] font-semibold text-base shadow-xs transition-all"
                  >
                    <span>{HERO_SLIDES[activeSlide].ctaSecondary}</span>
                    <ArrowRight className="w-4 h-4 text-[#3D342F]/60" />
                  </a>
                </div>

                {/* Verified Trust Badges */}
                <div className="pt-6 flex flex-wrap items-center gap-y-3 gap-x-4 text-xs sm:text-sm text-[#3D342F]/85">
                  <div className="flex items-center gap-2 bg-white/90 px-3.5 py-1.5 rounded-full border border-[#F3ECE3] shadow-xs">
                    <ShieldCheck className="w-4 h-4 text-[#3D342F]" />
                    <span className="font-bold">SIS N° 922866</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/90 px-3.5 py-1.5 rounded-full border border-[#F3ECE3] shadow-xs">
                    <CheckCircle2 className="w-4 h-4 text-[#E8C58D]" />
                    <span>Entorno Sensorial Seguro</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/90 px-3.5 py-1.5 rounded-full border border-[#F3ECE3] shadow-xs">
                    <Star className="w-4 h-4 text-[#E8C58D] fill-[#E8C58D]" />
                    <span>Boletas Reembolsables Fonasa/Isapres</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Carousel Controls */}
            <div className="absolute z-20 bottom-8 right-4 sm:right-8 flex items-center gap-3">
              <button
                id="hero-prev-slide-btn"
                onClick={() =>
                  setActiveSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1))
                }
                className="w-10 h-10 rounded-full bg-white/90 hover:bg-white border border-[#F3ECE3] text-[#3D342F] flex items-center justify-center shadow-xs transition-all cursor-pointer"
                aria-label="Diapositiva anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Dots Indicators */}
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/90 border border-[#F3ECE3] shadow-xs">
                {HERO_SLIDES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveSlide(i)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      activeSlide === i ? 'w-6 bg-[#F5C4B3]' : 'w-2 bg-[#F3ECE3] hover:bg-[#F8D7C9]'
                    }`}
                    aria-label={`Ir a diapositiva ${i + 1}`}
                  />
                ))}
              </div>

              <button
                id="hero-next-slide-btn"
                onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                className="w-10 h-10 rounded-full bg-white/90 hover:bg-white border border-[#F3ECE3] text-[#3D342F] flex items-center justify-center shadow-xs transition-all cursor-pointer"
                aria-label="Siguiente diapositiva"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* 3. TARJETAS DESTACADAS POST-HERO (FONDOS PASTEL CLAROS) */}
        {/* ------------------------------------------------------------- */}
        <section
          id="tarjetas-destacadas"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-12 relative z-30"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Tarjeta 1: Durazno Crema (#F9E9E0) */}
            <div
              id="card-especialidad-tea"
              className="relative overflow-hidden rounded-3xl bg-[#F9E9E0] text-[#3D342F] p-8 sm:p-10 shadow-sm border border-[#F5C4B3]/60 group hover:shadow-md transition-all"
            >
              <div className="relative z-10 space-y-4">
                <span className="inline-block px-3.5 py-1 rounded-full bg-white/80 border border-[#F5C4B3]/50 text-[#3D342F] text-xs font-bold tracking-wider uppercase shadow-2xs">
                  Especialidad Principal TEA / EA
                </span>
                <h3 className="font-serif-title text-2xl sm:text-3xl font-bold leading-snug text-[#3D342F]">
                  Evaluación y Acompañamiento Neurodivergente
                </h3>
                <p className="text-sm sm:text-base text-[#3D342F]/85 leading-relaxed">
                  Abordaje integral para personas autistas y sus familias desde una perspectiva neuroafirmativa. Identificación de perfiles sensoriales, prevención del burnout autista y acompañamiento en procesos de diagnóstico adulto.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => handleOpenBooking('evaluacion-diagnostica')}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#3D342F] hover:text-[#3D342F] transition-colors group-hover:translate-x-1 duration-200 cursor-pointer bg-white px-5 py-2.5 rounded-full border border-[#F5C4B3] shadow-xs"
                  >
                    <span>Saber más</span>
                    <ArrowRight className="w-4 h-4 text-[#3D342F]" />
                  </button>
                </div>
              </div>
            </div>

            {/* Tarjeta 2: Arena Lino (#F3ECE3) */}
            <div
              id="card-atencion-individual"
              className="relative overflow-hidden rounded-3xl bg-[#F3ECE3] text-[#3D342F] p-8 sm:p-10 shadow-sm border border-[#E8C58D]/40 group hover:shadow-md transition-all"
            >
              <div className="relative z-10 space-y-4">
                <span className="inline-block px-3.5 py-1 rounded-full bg-white/80 border border-[#E8C58D]/40 text-[#3D342F] text-xs font-bold tracking-wider uppercase shadow-2xs">
                  Atención Clínica Individual
                </span>
                <h3 className="font-serif-title text-2xl sm:text-3xl font-bold leading-snug text-[#3D342F]">
                  Psicoterapia Integral para Jóvenes y Adultos
                </h3>
                <p className="text-sm sm:text-base text-[#3D342F]/85 leading-relaxed">
                  Un espacio confidencial para la gestión de la ansiedad, regulación emocional, fortalecimiento de la autoestima y elaboración de crisis vitales. Sesiones de 50 minutos diseñadas a tu propio compás.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => handleOpenBooking('individual-online')}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#3D342F] hover:text-[#3D342F] transition-colors group-hover:translate-x-1 duration-200 cursor-pointer bg-white px-5 py-2.5 rounded-full border border-[#E8C58D]/50 shadow-xs"
                  >
                    <span>Consultar disponibilidad</span>
                    <ArrowRight className="w-4 h-4 text-[#3D342F]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* 4. FILOSOFÍA DE TRABAJO E INTEGRACIÓN DE ÁREAS (ESPACIO ÁUREO) */}
        {/* ------------------------------------------------------------- */}
        <section id="filosofia" className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered White Manifesto Card */}
          <div className="bg-white rounded-3xl p-8 sm:p-14 lg:p-16 border border-[#F2E8DF] shadow-sm relative overflow-hidden mb-16">
            <span className="absolute top-4 right-8 font-serif-title text-8xl text-[#F8D7C9]/40 select-none pointer-events-none">
              “
            </span>

            <div className="max-w-3xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F8D7C9]/70 text-[#3D342F] text-xs font-bold tracking-wider uppercase border border-[#F5C4B3]/60">
                <Heart className="w-3.5 h-3.5 fill-[#3D342F]/20" />
                <span>Filosofía de Acompañamiento</span>
              </div>

              <h2 className="font-serif-title text-2xl sm:text-4xl font-bold text-[#3D342F] leading-tight">
                Acompañar sin forzar, validar sin condiciones
              </h2>

              <blockquote className="text-lg sm:text-2xl text-[#3D342F]/90 font-serif-title italic leading-relaxed pt-2">
                “Comprendemos que cada proceso es único. Mi propósito no es juzgar ni imponer, sino ser una base segura y un refugio cálido desde donde puedas comprenderte, sanar y desplegar tu bienestar a tu propio tiempo.”
              </blockquote>

              <div className="pt-4 flex flex-col items-center">
                <div className="w-12 h-0.5 bg-[#F5C4B3] mb-3" />
                <p className="font-semibold text-base text-[#3D342F]">
                  Daniela Romero Katalinic
                </p>
                <p className="text-xs text-[#3D342F]/70 font-medium">
                  Psicóloga Clínica • Registro Nacional de Prestadores Individuales de Salud (SIS) N° 922866
                </p>
              </div>
            </div>
          </div>

          {/* Integrated Informative Areas Grid (Clean, informative, no prices on home) */}
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h3 className="font-serif-title text-2xl sm:text-3xl font-bold text-[#3D342F]">
                Áreas de Acompañamiento Integrado
              </h3>
              <p className="text-sm text-[#3D342F]/75">
                Procesos adaptados con respeto a cada etapa vital y estilo neurocognitivo.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SUPPORT_AREAS.map((area) => {
                const IconComponent = area.icon;
                return (
                  <div
                    key={area.id}
                    className={`${area.cardBg} rounded-3xl p-7 sm:p-8 border border-[#F2E8DF] shadow-2xs hover:shadow-xs transition-shadow flex flex-col justify-between`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-white text-[#3D342F] flex items-center justify-center border border-[#F2E8DF] shadow-2xs">
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/90 text-[#3D342F] border border-[#F2E8DF]">
                          {area.tagText}
                        </span>
                      </div>

                      <div>
                        <h4 className="font-serif-title text-xl font-bold text-[#3D342F]">
                          {area.title}
                        </h4>
                        <p className="text-xs font-medium text-[#3D342F]/70 mt-0.5">
                          {area.subtitle}
                        </p>
                      </div>

                      <p className="text-sm text-[#3D342F]/80 leading-relaxed">
                        {area.description}
                      </p>

                      <ul className="space-y-2 pt-2 border-t border-[#3D342F]/10">
                        {area.points.map((p, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-[#3D342F]/85">
                            <CheckCircle2 className="w-4 h-4 text-[#3D342F] shrink-0 mt-0.5" />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Subtle invitation to open booking modal */}
            <div className="text-center pt-6">
              <button
                onClick={() => handleOpenBooking()}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#F5C4B3] hover:bg-[#F8D7C9] text-[#3D342F] font-bold text-sm shadow-xs hover:shadow-sm transition-all active:scale-95 cursor-pointer border border-[#F5C4B3]"
              >
                <Calendar className="w-4 h-4" />
                <span>Consultar disponibilidad y agendar</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* 5. SECCIÓN "QUIÉN TE ACOMPAÑA" (Sobre Daniela Romero) */}
        {/* ------------------------------------------------------------- */}
        <section
          id="sobre-daniela"
          className="py-20 sm:py-28 bg-[#FFFDF9] border-y border-[#F3ECE3]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left Column: Portrait container with Serene Warm Smile & Glasses */}
              <div className="lg:col-span-5 relative">
                <div className="relative mx-auto max-w-md lg:max-w-none">
                  {/* Decorative pastel halo */}
                  <div className="absolute inset-0 rounded-3xl bg-[#F8D7C9]/40 transform rotate-2 scale-105 pointer-events-none" />

                  {/* Main Portrait Frame */}
                  <div className="relative rounded-3xl overflow-hidden bg-[#FAF8F5] border-2 border-[#F3ECE3] shadow-md aspect-[4/5]">
                    <Image
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=85"
                      alt="Daniela Romero Katalinic - Psicóloga Clínica"
                      fill
                      className="object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#3D342F]/75 via-transparent to-transparent" />

                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <p className="font-serif-title text-xl font-bold">
                        Daniela Romero Katalinic
                      </p>
                      <p className="text-xs text-[#F8D7C9] font-medium">
                        Psicóloga Clínica • La Serena, Chile
                      </p>
                    </div>
                  </div>

                  {/* Floating official accreditation badge */}
                  <div className="absolute -bottom-6 -right-2 sm:-right-4 bg-white rounded-2xl p-4 shadow-md border border-[#F3ECE3] flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#F8D7C9] text-[#3D342F] flex items-center justify-center border border-[#F5C4B3]/50">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#3D342F]">SIS N° 922866</p>
                      <p className="text-[11px] text-[#3D342F]/70 font-medium leading-tight">
                        Reg. Nac. Prestadores de Salud
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Bio & "The Wizard of Oz" Clinical Stance */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8D7C9]/70 text-[#3D342F] text-xs font-bold tracking-wider uppercase border border-[#F5C4B3]/50">
                  <User className="w-3.5 h-3.5" />
                  <span>Quién Te Acompaña</span>
                </div>

                <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-[#3D342F] leading-tight">
                  Hola, soy Daniela Romero
                </h2>

                <p className="text-base sm:text-lg text-[#3D342F]/85 leading-relaxed font-normal">
                  Soy psicóloga clínica con formación especializada y postítulo en <strong>Neurodivergencia y Espectro Autista (TEA/EA)</strong> en infancia, jóvenes y adultos.
                </p>

                {/* The "Wizard of Oz" Clinical Vision */}
                <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#F3ECE3] space-y-3">
                  <div className="flex items-center gap-2 text-[#3D342F] font-bold text-sm">
                    <Sparkles className="w-4 h-4 text-[#E8C58D]" />
                    <span>Una mirada centrada en ti (Acompañamiento sin imposición)</span>
                  </div>
                  <p className="text-sm text-[#3D342F]/80 leading-relaxed italic">
                    «Concibo la terapia al igual que en <em>El Mago de Oz</em>: no soy quien tiene todas las respuestas mágicas ni vengo a decirte cómo debes vivir. Mi labor es ser tu guía, brindarte el mapa y sostener el espacio seguro para que descubras que las herramientas y la fuerza ya residían dentro de ti.»
                  </p>
                </div>

                {/* Key Pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-[#F3ECE3]">
                    <div className="w-6 h-6 rounded-full bg-[#F8D7C9] text-[#3D342F] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#3D342F]">Escucha Activa 1 a 1</p>
                      <p className="text-xs text-[#3D342F]/70">50 a 60 min de atención plena y respetuosa.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-[#F3ECE3]">
                    <div className="w-6 h-6 rounded-full bg-[#F8D7C9] text-[#3D342F] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#3D342F]">Alianza Horizontal</p>
                      <p className="text-xs text-[#3D342F]/70">Trabajo colaborativo y de mutuo respeto.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-[#F3ECE3]">
                    <div className="w-6 h-6 rounded-full bg-[#F8D7C9] text-[#3D342F] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#3D342F]">Entorno Sensorial Seguro</p>
                      <p className="text-xs text-[#3D342F]/70">Luz suave natural y sin estímulos invasivos.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-[#F3ECE3]">
                    <div className="w-6 h-6 rounded-full bg-[#F8D7C9] text-[#3D342F] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#3D342F]">Respeto al Ritmo Propio</p>
                      <p className="text-xs text-[#3D342F]/70">Sin presiones ni exigencias rígidas.</p>
                    </div>
                  </div>
                </div>

                {/* Direct Actions */}
                <div className="pt-3 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => handleOpenBooking()}
                    className="px-7 py-3.5 rounded-full bg-[#F5C4B3] hover:bg-[#F8D7C9] text-[#3D342F] font-bold text-sm flex items-center gap-2 shadow-xs hover:shadow-sm transition-all cursor-pointer border border-[#F5C4B3]"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Agendar Consulta con Daniela</span>
                  </button>

                  <a
                    href="https://wa.me/56987654321?text=Hola%20Daniela,%20me%20gustar%C3%ADa%20hacerte%20una%20consulta"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 rounded-full border border-[#F3ECE3] bg-white hover:bg-[#F3ECE3]/40 text-[#3D342F] font-semibold text-sm flex items-center gap-2 transition-all shadow-2xs"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    <span>Escribirme por WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* 6. PROCESO DE RESERVA EN 3 PASOS & TESTIMONIOS */}
        {/* ------------------------------------------------------------- */}
        <section id="proceso" className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#F8D7C9]/70 text-[#3D342F] text-xs font-bold tracking-wider uppercase border border-[#F5C4B3]/50">
              Simple, Cómodo y Predecible
            </span>
            <h2 className="font-serif-title text-3xl sm:text-5xl font-bold text-[#3D342F]">
              ¿Cómo reservar tu sesión en 3 pasos?
            </h2>
            <p className="text-base sm:text-lg text-[#3D342F]/75">
              Diseñamos un flujo sin incertidumbres para que sepas con exactitud qué esperar antes, durante y después.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            {/* Step 1 */}
            <div
              id="step-1"
              className="bg-[#F9E9E0] rounded-3xl p-8 border border-[#F5C4B3]/50 shadow-2xs space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-white text-[#3D342F] font-serif-title text-2xl font-bold flex items-center justify-center border border-[#F5C4B3]/50 shadow-xs">
                  01
                </div>
                <h3 className="font-serif-title text-xl font-bold text-[#3D342F]">
                  Elige Modalidad y Horario
                </h3>
                <p className="text-sm text-[#3D342F]/75 leading-relaxed">
                  Selecciona si prefieres atención presencial en La Serena o videollamada online. El calendario te mostrará la disponibilidad inmediata en tiempo real.
                </p>
              </div>
              <div className="pt-4 border-t border-[#3D342F]/10 text-xs text-[#3D342F] font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#3D342F]" />
                <span>Sincronización instantánea</span>
              </div>
            </div>

            {/* Step 2 */}
            <div
              id="step-2"
              className="bg-[#F3ECE3] rounded-3xl p-8 border border-[#E8C58D]/40 shadow-2xs space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-white text-[#3D342F] font-serif-title text-2xl font-bold flex items-center justify-center border border-[#E8C58D]/40 shadow-xs">
                  02
                </div>
                <h3 className="font-serif-title text-xl font-bold text-[#3D342F]">
                  Confirma y Pre-paga en Línea
                </h3>
                <p className="text-sm text-[#3D342F]/75 leading-relaxed">
                  Transacción protegida mediante Webpay Plus, Mercado Pago o transferencia bancaria. Valores claros y transparentes sin costos ocultos.
                </p>
              </div>
              <div className="pt-4 border-t border-[#3D342F]/10 text-xs text-[#3D342F] font-bold flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-[#E8C58D]" />
                <span>Pago 100% cifrado y seguro</span>
              </div>
            </div>

            {/* Step 3 */}
            <div
              id="step-3"
              className="bg-[#FAF2EB] rounded-3xl p-8 border border-[#F2E8DF] shadow-2xs space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-white text-[#3D342F] font-serif-title text-2xl font-bold flex items-center justify-center border border-[#F2E8DF] shadow-xs">
                  03
                </div>
                <h3 className="font-serif-title text-xl font-bold text-[#3D342F]">
                  Recibe Confirmación y Boleta
                </h3>
                <p className="text-sm text-[#3D342F]/75 leading-relaxed">
                  Te enviaremos los datos de acceso a Google Meet o mapa de llegada en La Serena, junto con tu boleta de salud electrónica para reembolso en Fonasa o Isapre.
                </p>
              </div>
              <div className="pt-4 border-t border-[#3D342F]/10 text-xs text-[#3D342F] font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#3D342F]" />
                <span>Boleta válida para reembolso</span>
              </div>
            </div>
          </div>

          {/* Testimonios Section */}
          <div id="testimonios" className="space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="inline-block px-4 py-1 rounded-full bg-[#F8D7C9]/60 text-[#3D342F] text-xs font-bold tracking-wider uppercase border border-[#F5C4B3]/40">
                Experiencias Reales
              </span>
              <h3 className="font-serif-title text-3xl sm:text-4xl font-bold text-[#3D342F]">
                Lo que comparten quienes han consultado
              </h3>
              <p className="text-sm text-[#3D342F]/75">
                Testimonios de pacientes que han encontrado un espacio de confianza y contención.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((testi) => (
                <div
                  key={testi.id}
                  className="bg-white rounded-3xl p-7 border border-[#F3ECE3] shadow-xs flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    {/* Stars in Honey Gold */}
                    <div className="flex items-center gap-1 text-[#E8C58D]">
                      {[...Array(testi.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#E8C58D]" />
                      ))}
                    </div>
                    <p className="text-sm text-[#3D342F]/85 italic leading-relaxed">
                      “{testi.text}”
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#F3ECE3] flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-[#3D342F]">{testi.name}</p>
                      <p className="text-xs text-[#3D342F]/65">{testi.role}</p>
                      <p className="text-[11px] text-[#3D342F]/50">{testi.location}</p>
                    </div>
                    {testi.verified && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#3D342F] bg-[#F8D7C9]/60 px-2 py-0.5 rounded-full border border-[#F5C4B3]/50">
                        <CheckCircle2 className="w-3 h-3 text-[#3D342F]" />
                        <span>Verificado</span>
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* 7. PRE-FOOTER CALL TO ACTION (LUMINOSO Y ACOGEDOR) */}
        {/* ------------------------------------------------------------- */}
        <section className="bg-[#F8D7C9]/40 border-t border-[#F5C4B3]/40 py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
            <h3 className="font-serif-title text-2xl sm:text-4xl font-bold text-[#3D342F]">
              ¿Deseas dar el primer paso hacia un espacio seguro?
            </h3>
            <p className="text-base text-[#3D342F]/80 max-w-2xl mx-auto">
              Coordina tu hora de atención presencial en La Serena o en modalidad online. Si tienes dudas previas, estamos disponibles por WhatsApp.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                onClick={() => handleOpenBooking()}
                className="px-8 py-4 rounded-full bg-[#F5C4B3] hover:bg-[#F8D7C9] text-[#3D342F] font-bold text-base shadow-sm hover:shadow-md transition-all active:scale-95 cursor-pointer border border-[#F5C4B3]"
              >
                <Calendar className="w-5 h-5 inline-block mr-2" />
                <span>Agendar Cita en Línea</span>
              </button>

              <a
                href="https://wa.me/56987654321?text=Hola%20Daniela,%20me%20gustar%C3%ADa%20hacer%20una%20consulta"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-4 rounded-full bg-white hover:bg-[#FAF8F5] text-[#3D342F] font-semibold text-base border border-[#F3ECE3] shadow-2xs transition-all flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5 text-[#25D366]" />
                <span>Consultar por WhatsApp</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ------------------------------------------------------------- */}
      {/* 8. FOOTER ELEGANTE Y SUAVE (CAFÉ MOCA SUAVE / TOPO #3A322D) */}
      {/* ------------------------------------------------------------- */}
      <footer id="main-footer" className="bg-[#3A322D] text-[#FAF8F5] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-14 border-b border-white/10">
            {/* Col 1: Identity & Accreditation */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#F8D7C9] text-[#3D342F] flex items-center justify-center">
                  <Heart className="w-5 h-5 fill-[#3D342F]/20" />
                </div>
                <div>
                  <span className="font-serif-title text-xl font-bold tracking-tight text-white">
                    Yo Te Apoyo
                  </span>
                  <p className="text-xs text-[#FAF8F5]/70">Psicología Clínica & Neurodivergencia</p>
                </div>
              </div>

              <p className="text-xs text-[#FAF8F5]/80 leading-relaxed">
                Atención clínica especializada para infancias, jóvenes y personas adultas autistas o con desafíos en regulación emocional y ansiedad.
              </p>

              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-xs space-y-1">
                <p className="font-bold text-[#E8C58D]">Acreditación Oficial de Salud</p>
                <p className="text-white/80">
                  Registro Nacional de Prestadores Individuales de Salud (SIS) N° 922866
                </p>
              </div>
            </div>

            {/* Col 2: Ubicación y Horarios */}
            <div className="space-y-4">
              <h4 className="font-serif-title text-base font-bold text-white tracking-wide">
                Ubicación & Modalidades
              </h4>
              <ul className="space-y-3 text-xs text-[#FAF8F5]/80">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#F5C4B3] shrink-0 mt-0.5" />
                  <span>
                    <strong>Consulta Presencial:</strong> Sector San Joaquín / Av. Cuatro Esquinas, La Serena, Región de Coquimbo.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Compass className="w-4 h-4 text-[#F5C4B3] shrink-0 mt-0.5" />
                  <span>
                    <strong>Atención Online:</strong> Videollamadas seguras vía Google Meet para todo Chile.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#F5C4B3] shrink-0 mt-0.5" />
                  <span>
                    <strong>Horario:</strong> Lunes a Viernes de 09:00 a 19:30 hrs. Sábados con agenda coordinada.
                  </span>
                </li>
              </ul>
            </div>

            {/* Col 3: Enlaces Rápidos y Medios de Pago */}
            <div className="space-y-4">
              <h4 className="font-serif-title text-base font-bold text-white tracking-wide">
                Información del Servicio
              </h4>
              <ul className="space-y-2 text-xs text-[#FAF8F5]/80">
                <li>
                  <a href="#filosofia" className="hover:text-[#F5C4B3] transition-colors">
                    • Filosofía Neuroafirmativa
                  </a>
                </li>
                <li>
                  <a href="#sobre-daniela" className="hover:text-[#F5C4B3] transition-colors">
                    • Sobre Daniela Romero Katalinic
                  </a>
                </li>
                <li>
                  <a href="#proceso" className="hover:text-[#F5C4B3] transition-colors">
                    • Flujo de Reserva en 3 Pasos
                  </a>
                </li>
                <li>
                  <button
                    onClick={() => handleOpenBooking()}
                    className="hover:text-[#F5C4B3] transition-colors text-left cursor-pointer"
                  >
                    • Ver Tarifas y Agendar
                  </button>
                </li>
              </ul>

              <div className="pt-2">
                <p className="text-xs font-semibold text-white/90 mb-2">Medios de Pago Aceptados:</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 rounded bg-white/10 text-[11px] text-white">Webpay Plus</span>
                  <span className="px-2 py-1 rounded bg-white/10 text-[11px] text-white">Mercado Pago</span>
                  <span className="px-2 py-1 rounded bg-white/10 text-[11px] text-white">Transferencia</span>
                </div>
              </div>
            </div>

            {/* Col 4: Contacto Directo & WhatsApp */}
            <div className="space-y-4">
              <h4 className="font-serif-title text-base font-bold text-white tracking-wide">
                Contacto Directo
              </h4>
              <p className="text-xs text-[#FAF8F5]/80">
                ¿Prefieres consultar por mensaje antes de agendar? Escríbenos directamente.
              </p>

              <a
                href="https://wa.me/56987654321?text=Hola%20Daniela,%20me%20gustar%C3%ADa%20consultar%20por%20una%20sesi%C3%B3n"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Hablemos por WhatsApp</span>
              </a>

              <div className="text-xs text-[#FAF8F5]/70 space-y-1 pt-1">
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#F5C4B3]" />
                  <span>contacto@yoteapoyo.cl</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#F5C4B3]" />
                  <span>+56 9 8765 4321</span>
                </p>
              </div>
            </div>
          </div>

          {/* Sub-footer with credits */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#FAF8F5]/60 gap-4">
            <p>© 2026 Yo Te Apoyo (yoteapoyo.cl) • Todos los derechos reservados.</p>
            <p className="hover:text-[#FAF8F5] transition-colors">
              Sitio desarrollado con ♡ por{' '}
              <a
                href="https://paginaspro.cl"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#F5C4B3] hover:underline"
              >
                PáginasPro (paginaspro.cl)
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* ------------------------------------------------------------- */}
      {/* 9. MODAL INTERACTIVO DE AGENDAMIENTO Y TARIFAS TRANSPARENTES */}
      {/* ------------------------------------------------------------- */}
      {isBookingModalOpen && (
        <div
          id="booking-modal-overlay"
          className="fixed inset-0 z-50 bg-[#3D342F]/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
        >
          <div
            id="booking-modal-card"
            className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-[#F2E8DF] overflow-hidden my-auto max-h-[92vh] flex flex-col animate-in fade-in zoom-in-95 duration-150"
          >
            {/* Modal Header */}
            <div className="px-6 py-4 bg-[#FAF8F5] border-b border-[#F3ECE3] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#F8D7C9] text-[#3D342F] flex items-center justify-center">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif-title text-lg font-bold text-[#3D342F]">
                    Agendamiento de Sesión
                  </h3>
                  <p className="text-xs text-[#3D342F]/70">
                    Psicóloga Daniela Romero • SIS N° 922866
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsBookingModalOpen(false)}
                className="p-2 rounded-xl text-[#3D342F]/60 hover:text-[#3D342F] hover:bg-[#F3ECE3] transition-colors"
                aria-label="Cerrar modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body with step flow */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm text-[#3D342F]">
              {/* Step indicator */}
              <div className="flex items-center justify-between text-xs font-semibold px-1">
                <div className={`flex items-center gap-1.5 ${bookingStep >= 1 ? 'text-[#3D342F]' : 'text-gray-400'}`}>
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${bookingStep >= 1 ? 'bg-[#F5C4B3] text-[#3D342F] font-bold' : 'bg-gray-200'}`}>1</span>
                  <span>Servicio & Horario</span>
                </div>
                <div className="w-8 h-0.5 bg-[#F3ECE3]" />
                <div className={`flex items-center gap-1.5 ${bookingStep >= 2 ? 'text-[#3D342F]' : 'text-gray-400'}`}>
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${bookingStep >= 2 ? 'bg-[#F5C4B3] text-[#3D342F] font-bold' : 'bg-gray-200'}`}>2</span>
                  <span>Datos & Pago</span>
                </div>
                <div className="w-8 h-0.5 bg-[#F3ECE3]" />
                <div className={`flex items-center gap-1.5 ${bookingStep === 3 ? 'text-[#3D342F]' : 'text-gray-400'}`}>
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${bookingStep === 3 ? 'bg-[#F5C4B3] text-[#3D342F] font-bold' : 'bg-gray-200'}`}>3</span>
                  <span>Confirmación</span>
                </div>
              </div>

              {/* STEP 1: Select Service, Modality, Date & Time */}
              {bookingStep === 1 && (
                <div className="space-y-6">
                  {/* Service Selection with Transparent Rates */}
                  <div className="space-y-2.5">
                    <label className="block text-xs font-bold text-[#3D342F] uppercase tracking-wider">
                      1. Selecciona el Tipo de Sesión y Tarifa
                    </label>
                    <div className="grid grid-cols-1 gap-2.5">
                      {SERVICE_OPTIONS.map((service) => (
                        <div
                          key={service.id}
                          onClick={() => {
                            setSelectedServiceId(service.id);
                            if (service.id.includes('presencial')) setSelectedModality('presencial');
                            else if (service.id.includes('online')) setSelectedModality('online');
                          }}
                          className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-start justify-between gap-3 ${
                            selectedServiceId === service.id
                              ? 'bg-[#F9E9E0] border-[#F5C4B3] shadow-xs'
                              : 'bg-white border-[#F3ECE3] hover:bg-[#FAF8F5]'
                          }`}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <p className="font-bold text-[#3D342F] text-sm">{service.name}</p>
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-white font-medium border border-[#F3ECE3]">
                                {service.duration}
                              </span>
                            </div>
                            <p className="text-xs text-[#3D342F]/75">{service.description}</p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="font-serif-title font-bold text-base text-[#3D342F]">
                              {service.formattedPrice}
                            </p>
                            <p className="text-[10px] text-[#3D342F]/60">Reembolsable</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Modality toggle */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-[#3D342F] uppercase tracking-wider">
                      2. Modalidad de Atención
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedModality('online')}
                        className={`p-3 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                          selectedModality === 'online'
                            ? 'bg-[#F5C4B3] border-[#F5C4B3] text-[#3D342F]'
                            : 'bg-white border-[#F3ECE3] text-[#3D342F]/80'
                        }`}
                      >
                        <Compass className="w-4 h-4" />
                        <span>Online (Todo Chile)</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedModality('presencial')}
                        className={`p-3 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                          selectedModality === 'presencial'
                            ? 'bg-[#F5C4B3] border-[#F5C4B3] text-[#3D342F]'
                            : 'bg-white border-[#F3ECE3] text-[#3D342F]/80'
                        }`}
                      >
                        <MapPin className="w-4 h-4" />
                        <span>Presencial (La Serena)</span>
                      </button>
                    </div>
                  </div>

                  {/* Date & Time Selector (Cal.com simulation) */}
                  <div className="space-y-3 p-4 rounded-2xl bg-[#FAF8F5] border border-[#F3ECE3]">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-[#3D342F] uppercase tracking-wider">
                        3. Fecha y Hora Disponible (Agosto 2026)
                      </label>
                      <span className="text-[11px] text-[#3D342F]/70 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Zona Horaria: Santiago de Chile</span>
                      </span>
                    </div>

                    {/* Date pills */}
                    <div className="grid grid-cols-6 gap-2">
                      {calendarDays.map((d) => (
                        <button
                          key={d.fullDate}
                          type="button"
                          disabled={!d.available}
                          onClick={() => setSelectedDate(d.fullDate)}
                          className={`py-2 px-1 rounded-xl text-center border transition-all cursor-pointer ${
                            !d.available
                              ? 'opacity-40 bg-gray-100 border-gray-200 cursor-not-allowed'
                              : selectedDate === d.fullDate
                              ? 'bg-[#3D342F] text-white border-[#3D342F] shadow-xs'
                              : 'bg-white text-[#3D342F] border-[#F3ECE3] hover:border-[#F5C4B3]'
                          }`}
                        >
                          <span className="block text-[10px] uppercase font-semibold">{d.day}</span>
                          <span className="block text-sm font-bold">{d.date}</span>
                        </button>
                      ))}
                    </div>

                    {/* Time slots */}
                    <div className="pt-2">
                      <p className="text-xs text-[#3D342F]/70 mb-2">Horas disponibles para el día seleccionado:</p>
                      <div className="flex flex-wrap gap-2">
                        {availableHours.map((hour) => (
                          <button
                            key={hour}
                            type="button"
                            onClick={() => setSelectedTime(hour)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                              selectedTime === hour
                                ? 'bg-[#F5C4B3] border-[#F5C4B3] text-[#3D342F] shadow-2xs'
                                : 'bg-white border-[#F3ECE3] text-[#3D342F] hover:bg-[#F9E9E0]'
                            }`}
                          >
                            {hour} hrs
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Summary & Next Button */}
                  <div className="pt-2 flex items-center justify-between border-t border-[#F3ECE3]">
                    <div>
                      <p className="text-xs text-[#3D342F]/70">Valor total a pagar:</p>
                      <p className="font-serif-title font-bold text-lg text-[#3D342F]">
                        {currentSelectedService.formattedPrice}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setBookingStep(2)}
                      className="px-6 py-3 rounded-full bg-[#F5C4B3] hover:bg-[#F8D7C9] text-[#3D342F] font-bold text-sm flex items-center gap-2 border border-[#F5C4B3] cursor-pointer shadow-xs"
                    >
                      <span>Continuar con mis datos</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Patient Information & Pre-payment */}
              {bookingStep === 2 && (
                <form onSubmit={handleBookingNext} className="space-y-4">
                  <div className="p-3 rounded-2xl bg-[#F9E9E0] border border-[#F5C4B3]/60 text-xs flex items-center justify-between">
                    <div>
                      <p className="font-bold text-[#3D342F]">{currentSelectedService.name}</p>
                      <p className="text-[#3D342F]/75">
                        {selectedDate} a las {selectedTime} hrs • {selectedModality === 'online' ? 'Online (Google Meet)' : 'Presencial (La Serena)'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBookingStep(1)}
                      className="text-xs text-[#3D342F] underline font-semibold"
                    >
                      Modificar
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#3D342F] mb-1">
                        Nombre Completo *
                      </label>
                      <input
                        type="text"
                        required
                        value={patientForm.name}
                        onChange={(e) => setPatientForm({ ...patientForm, name: e.target.value })}
                        placeholder="Ej: Carolina Andrea Soto"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#F3ECE3] bg-[#FAF8F5] text-xs focus:outline-none focus:ring-2 focus:ring-[#F5C4B3]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#3D342F] mb-1">
                        RUT (Para Boleta Reembolsable) *
                      </label>
                      <input
                        type="text"
                        required
                        value={patientForm.rut}
                        onChange={(e) => setPatientForm({ ...patientForm, rut: e.target.value })}
                        placeholder="Ej: 18.765.432-1"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#F3ECE3] bg-[#FAF8F5] text-xs focus:outline-none focus:ring-2 focus:ring-[#F5C4B3]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#3D342F] mb-1">
                        Correo Electrónico *
                      </label>
                      <input
                        type="email"
                        required
                        value={patientForm.email}
                        onChange={(e) => setPatientForm({ ...patientForm, email: e.target.value })}
                        placeholder="ejemplo@correo.cl"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#F3ECE3] bg-[#FAF8F5] text-xs focus:outline-none focus:ring-2 focus:ring-[#F5C4B3]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#3D342F] mb-1">
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={patientForm.phone}
                        onChange={(e) => setPatientForm({ ...patientForm, phone: e.target.value })}
                        placeholder="+56 9 1234 5678"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#F3ECE3] bg-[#FAF8F5] text-xs focus:outline-none focus:ring-2 focus:ring-[#F5C4B3]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#3D342F] mb-1">
                      Motivo de Consulta o Preferencias Sensoriales (Opcional)
                    </label>
                    <textarea
                      rows={2}
                      value={patientForm.reason}
                      onChange={(e) => setPatientForm({ ...patientForm, reason: e.target.value })}
                      placeholder="Cuéntanos brevemente qué buscas abordar o si tienes alguna acomodación sensorial especial..."
                      className="w-full px-3.5 py-2 rounded-xl border border-[#F3ECE3] bg-[#FAF8F5] text-xs focus:outline-none focus:ring-2 focus:ring-[#F5C4B3]"
                    />
                  </div>

                  {/* Payment method selector */}
                  <div className="space-y-2 pt-2 border-t border-[#F3ECE3]">
                    <label className="block text-xs font-bold text-[#3D342F] uppercase tracking-wider">
                      Método de Pago Seguro
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedPaymentMethod('webpay')}
                        className={`p-2.5 rounded-xl border text-xs font-bold text-center cursor-pointer transition-all ${
                          selectedPaymentMethod === 'webpay'
                            ? 'bg-[#F5C4B3] border-[#F5C4B3] text-[#3D342F]'
                            : 'bg-white border-[#F3ECE3] text-[#3D342F]/70'
                        }`}
                      >
                        Webpay Plus
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedPaymentMethod('mercadopago')}
                        className={`p-2.5 rounded-xl border text-xs font-bold text-center cursor-pointer transition-all ${
                          selectedPaymentMethod === 'mercadopago'
                            ? 'bg-[#F5C4B3] border-[#F5C4B3] text-[#3D342F]'
                            : 'bg-white border-[#F3ECE3] text-[#3D342F]/70'
                        }`}
                      >
                        Mercado Pago
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedPaymentMethod('transferencia')}
                        className={`p-2.5 rounded-xl border text-xs font-bold text-center cursor-pointer transition-all ${
                          selectedPaymentMethod === 'transferencia'
                            ? 'bg-[#F5C4B3] border-[#F5C4B3] text-[#3D342F]'
                            : 'bg-white border-[#F3ECE3] text-[#3D342F]/70'
                        }`}
                      >
                        Transferencia
                      </button>
                    </div>
                  </div>

                  <div className="pt-3 flex items-center justify-between border-t border-[#F3ECE3]">
                    <button
                      type="button"
                      onClick={() => setBookingStep(1)}
                      className="text-xs text-[#3D342F] font-semibold"
                    >
                      ← Volver atrás
                    </button>

                    <button
                      type="submit"
                      className="px-6 py-3 rounded-full bg-[#F5C4B3] hover:bg-[#F8D7C9] text-[#3D342F] font-bold text-sm flex items-center gap-2 border border-[#F5C4B3] cursor-pointer shadow-xs"
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>Confirmar y Pagar {currentSelectedService.formattedPrice}</span>
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 3: Booking Success */}
              {bookingStep === 3 && (
                <div className="text-center py-6 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#F8D7C9] text-[#3D342F] flex items-center justify-center mx-auto border border-[#F5C4B3]">
                    <CheckCircle2 className="w-9 h-9 text-[#3D342F]" />
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-serif-title text-2xl font-bold text-[#3D342F]">
                      ¡Reserva Confirmada con Éxito!
                    </h4>
                    <p className="text-xs text-[#3D342F]/80 max-w-md mx-auto">
                      Hemos enviado los detalles a tu correo electrónico junto con la boleta de salud electrónica (SIS N° 922866) para tu reembolso.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#F3ECE3] text-left text-xs space-y-1.5 max-w-md mx-auto">
                    <p><strong>Paciente:</strong> {patientForm.name || 'Paciente Registrado'}</p>
                    <p><strong>Sesión:</strong> {currentSelectedService.name}</p>
                    <p><strong>Fecha y Hora:</strong> {selectedDate} a las {selectedTime} hrs</p>
                    <p><strong>Modalidad:</strong> {selectedModality === 'online' ? 'Google Meet (Online)' : 'Presencial (Sector San Joaquín, La Serena)'}</p>
                    <p><strong>Total Pagado:</strong> {currentSelectedService.formattedPrice}</p>
                  </div>

                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={() => setIsBookingModalOpen(false)}
                      className="px-8 py-3 rounded-full bg-[#3D342F] text-white font-bold text-xs hover:bg-[#2B231F] transition-all cursor-pointer"
                    >
                      Cerrar y Volver al Sitio
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
