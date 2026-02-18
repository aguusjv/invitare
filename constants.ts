import { EventData, RSVP } from './types';

const futureDate = (monthsAhead: number) => {
  const d = new Date();
  d.setMonth(d.getMonth() + monthsAhead);
  return d.toISOString();
};

export const INITIAL_EVENTS: EventData[] = [
  // ======================
  // BODAS (3 ejemplos: Esencial / Premium / Signature)
  // ======================
  {
    id: 'boda-esencial',
    type: 'wedding',
    title: 'Boda | Esencial',
    date: futureDate(2),
    displayDate: 'Viernes 22 de Septiembre',
    message: 'Todo lo importante, bien presentado. Estética premium, sin vueltas.',
    heroImage:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=1600',
    party: {
      title: 'Recepción',
      name: 'Faena Arts Center',
      address: 'Aimé Painé 1169, Puerto Madero',
      url: 'https://maps.google.com',
      time: '21:30 HS',
    },
    dressCode: 'Black Tie',
    galleryImages: [
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1465495910483-0d6749ee9f4a?auto=format&fit=crop&q=80&w=400',
    ],
  },
  {
    id: 'boda-premium',
    type: 'wedding',
    title: 'Boda | Premium',
    date: futureDate(3),
    displayDate: 'Sábado 14 de Octubre',
    message: 'Interactividad y detalles: música, galería y RSVP más completo.',
    heroImage:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1600',
    ceremony: {
      title: 'Ceremonia',
      name: 'Jardín de la Estancia',
      address: 'Ruta 28, Km 5, Pilar',
      url: 'https://maps.google.com',
      time: '17:00 HS',
    },
    party: {
      title: 'Celebración',
      name: 'Salón del Bosque',
      address: 'Ruta 28, Km 5, Pilar',
      url: 'https://maps.google.com',
      time: '20:00 HS',
    },
    dressCode: 'Elegante Sport',
    bankInfo: {
      alias: 'EVENTO.REGALO.ALIAS',
      cbu: '0000003100098765432101',
      bank: 'ICBC',
    },
    galleryImages: [
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=400',
    ],
  },
  {
    id: 'boda-signature',
    type: 'wedding',
    title: 'Boda | Signature',
    date: futureDate(4),
    displayDate: 'Sábado 11 de Noviembre',
    message: 'Experiencia completa con dashboard y máximo nivel de detalle.',
    heroImage:
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1600',
    ceremony: {
      title: 'Ceremonia',
      name: 'Basílica del Santísimo Sacramento',
      address: 'San Martín 1035, Retiro',
      url: 'https://maps.google.com',
      time: '18:30 HS',
    },
    party: {
      title: 'Recepción',
      name: 'Alvear Palace Hotel',
      address: 'Av. Alvear 1891, Recoleta',
      url: 'https://maps.google.com',
      time: '21:00 HS',
    },
    dressCode: 'Gala / Black Tie',
    hashtag: '#EventoSignature',
    bankInfo: {
      alias: 'REGALO.SIGNATURE.ALIAS',
      cbu: '0000003100012345678901',
      bank: 'Banco Galicia',
    },
    galleryImages: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=400',
    ],
  },

  // ======================
  // 15 AÑOS (3 ejemplos)
  // ======================
  {
    id: 'quince-esencial',
    type: 'birthday15',
    title: '15 Años | Esencial',
    date: futureDate(2),
    displayDate: 'Sábado 3 de Agosto',
    message: 'Una invitación clara, estética y lista para compartir.',
    heroImage:
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=1600',
    party: {
      title: 'Fiesta',
      name: 'Salón Aurora',
      address: 'Av. del Libertador, CABA',
      url: 'https://maps.google.com',
      time: '21:00 HS',
    },
    dressCode: 'Elegante / Glam',
    hashtag: '#Mis15',
    galleryImages: [
      'https://images.unsplash.com/photo-1520962917960-4d9f25f0b7db?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1523438097201-d8b84e6a7d6b?auto=format&fit=crop&q=80&w=400',
    ],
  },
  {
    id: 'quince-premium',
    type: 'birthday15',
    title: '15 Años | Premium',
    date: futureDate(3),
    displayDate: 'Sábado 17 de Agosto',
    message: 'Más experiencia: galería destacada + detalles bien ordenados.',
    heroImage:
      'https://images.unsplash.com/photo-1523438097201-d8b84e6a7d6b?auto=format&fit=crop&q=80&w=1600',
    party: {
      title: 'Fiesta',
      name: 'Salón Prisma',
      address: 'Zona Norte, Buenos Aires',
      url: 'https://maps.google.com',
      time: '21:30 HS',
    },
    dressCode: 'Glam / Brillante',
    hashtag: '#QuinceNight',
    bankInfo: {
      alias: 'REGALO.QUINCE.ALIAS',
      cbu: '0000003100011111222233',
      bank: 'BBVA',
    },
    galleryImages: [
      'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1520962917960-4d9f25f0b7db?auto=format&fit=crop&q=80&w=400',
    ],
  },
  {
    id: 'quince-signature',
    type: 'birthday15',
    title: '15 Años | Signature',
    date: futureDate(4),
    displayDate: 'Sábado 7 de Septiembre',
    message: 'El paquete completo para organizar invitados con control total.',
    heroImage:
      'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&q=80&w=1600',
    party: {
      title: 'Fiesta',
      name: 'Hotel & Eventos',
      address: 'CABA',
      url: 'https://maps.google.com',
      time: '22:00 HS',
    },
    dressCode: 'Elegante',
    hashtag: '#QuinceSignature',
    bankInfo: {
      alias: 'REGALO.15.SIGNATURE',
      cbu: '0000003100077777666655',
      bank: 'Galicia',
    },
    galleryImages: [
      'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&q=80&w=400',
    ],
  },

  // ======================
  // CUMPLES / CELEBRACIONES (3 ejemplos)
  // ======================
  {
    id: 'cumple-esencial',
    type: 'birthday',
    title: 'Cumple | Esencial',
    date: futureDate(2),
    displayDate: 'Viernes 20 de Septiembre',
    message: 'Información clara, estética cuidada y fácil de enviar.',
    heroImage:
      'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&q=80&w=1600',
    party: {
      title: 'Celebración',
      name: 'Rooftop & Bar',
      address: 'Palermo, CABA',
      url: 'https://maps.google.com',
      time: '22:00 HS',
    },
    dressCode: 'Smart Casual',
    hashtag: '#MiCumple',
    galleryImages: [
      'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1522071901873-411886a10004?auto=format&fit=crop&q=80&w=400',
    ],
  },
  {
    id: 'cumple-premium',
    type: 'birthday',
    title: 'Cumple | Premium',
    date: futureDate(3),
    displayDate: 'Sábado 5 de Octubre',
    message: 'Galería + regalos + detalles organizados para que nadie pregunte nada.',
    heroImage:
      'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&q=80&w=1600',
    party: {
      title: 'Fiesta',
      name: 'Casa Quinta',
      address: 'Zona Oeste, Buenos Aires',
      url: 'https://maps.google.com',
      time: '20:00 HS',
    },
    dressCode: 'Casual',
    bankInfo: {
      alias: 'REGALO.CUMPLE.ALIAS',
      cbu: '0000003100099999888877',
      bank: 'Santander',
    },
    galleryImages: [
      'https://images.unsplash.com/photo-1520962917960-4d9f25f0b7db?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=400',
    ],
  },
  {
    id: 'cumple-signature',
    type: 'birthday',
    title: 'Cumple | Signature',
    date: futureDate(4),
    displayDate: 'Sábado 26 de Octubre',
    message: 'Para eventos grandes: gestión y control de invitados.',
    heroImage:
      'https://images.unsplash.com/photo-1523438097201-d8b84e6a7d6b?auto=format&fit=crop&q=80&w=1600',
    party: {
      title: 'Evento',
      name: 'Salón Central',
      address: 'CABA',
      url: 'https://maps.google.com',
      time: '21:00 HS',
    },
    dressCode: 'Elegante Sport',
    hashtag: '#CelebracionSignature',
    galleryImages: [
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1522071901873-411886a10004?auto=format&fit=crop&q=80&w=400',
    ],
  },

  // ======================
  // EMPRESAS (3 ejemplos)
  // ======================
  {
    id: 'empresa-esencial',
    type: 'corporate',
    title: 'Empresa | Esencial',
    date: futureDate(2),
    displayDate: 'Jueves 12 de Diciembre',
    message: 'Invitación corporativa sobria y clara para compartir por equipo.',
    heroImage:
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=1600',
    party: {
      title: 'Evento',
      name: 'Hotel & Convention Center',
      address: 'Microcentro, CABA',
      url: 'https://maps.google.com',
      time: '20:30 HS',
    },
    dressCode: 'Cocktail',
    hashtag: '#TeamNight',
    galleryImages: [
      'https://images.unsplash.com/photo-1522071901873-411886a10004?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=400',
    ],
  },
  {
    id: 'empresa-premium',
    type: 'corporate',
    title: 'Empresa | Premium',
    date: futureDate(3),
    displayDate: 'Viernes 13 de Diciembre',
    message: 'Más experiencia: galería, agenda y detalles bien segmentados.',
    heroImage:
      'https://images.unsplash.com/photo-1522071901873-411886a10004?auto=format&fit=crop&q=80&w=1600',
    party: {
      title: 'After Office',
      name: 'Rooftop Empresarial',
      address: 'Puerto Madero, CABA',
      url: 'https://maps.google.com',
      time: '19:30 HS',
    },
    dressCode: 'Smart / Cocktail',
    hashtag: '#CompanyNight',
    galleryImages: [
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1522071901873-411886a10004?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1529336953121-ad108eda0b21?auto=format&fit=crop&q=80&w=400',
    ],
  },
  {
    id: 'empresa-signature',
    type: 'corporate',
    title: 'Empresa | Signature',
    date: futureDate(4),
    displayDate: 'Miércoles 18 de Diciembre',
    message: 'Para eventos grandes: dashboard y gestión completa de confirmaciones.',
    heroImage:
      'https://images.unsplash.com/photo-1529336953121-ad108eda0b21?auto=format&fit=crop&q=80&w=1600',
    party: {
      title: 'Gala Anual',
      name: 'Centro de Convenciones',
      address: 'CABA',
      url: 'https://maps.google.com',
      time: '20:00 HS',
    },
    dressCode: 'Gala / Cocktail',
    hashtag: '#AnnualGala',
    galleryImages: [
      'https://images.unsplash.com/photo-1529336953121-ad108eda0b21?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=400',
    ],
  },
];

export const INITIAL_RSVPS: Record<string, RSVP[]> = Object.fromEntries(
  INITIAL_EVENTS.map((e) => [e.id, []])
);
