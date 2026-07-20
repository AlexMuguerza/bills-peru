import urbana1Img from '../assets/collections/nadal-toffi-premium.png'
import urbana2Img from '../assets/collections/monster-habano-suela02-amarillo.png'
import chuteraImg from '../assets/collections/cheap-habano-suela02.png'
import ibericaImg from '../assets/collections/armadillo-habano-suela01.png'

export type Product = {
  id: string
  name: string
  category: string
  price: number
  currency: string
  swatch: string
  image: string
  tag?: string
  detail: string
}

export const categories = [
  {
    slug: 'urbanas',
    title: 'Urbanas',
    subtitle: 'Casual · Uso diario · 100% cuero',
    description:
      'Zapatillas urbanas hechas a mano con cuero vacuno genuino. Resistentes al uso diario, cómodas desde el primer día y con el carácter del calzado que no se pela ni se quiebra como el sintético.',
  },
  {
    slug: 'chuteras',
    title: 'Chuteras',
    subtitle: 'Fútbol · Suela EVA de alta tracción',
    description:
      'Calzado especializado para fútbol y pichangas. Capellada 100% cuero vacuno, suela de alta tracción y comodidad reforzada para quienes viven la cancha en serio.',
  },
  {
    slug: 'botas',
    title: 'Botas',
    subtitle: 'Todo terreno · Alta resistencia',
    description:
      'Botas y botines de cuero vacuno curtido para trabajo pesado, motociclismo o uso urbano contundente. Nuestra línea Ibérica es la prueba: pasaron pruebas de resistencia al fuego sin despegar una costura.',
  },
  {
    slug: 'botines',
    title: 'Botines',
    subtitle: 'Estructura firme · Forro interior',
    description:
      'Botines de vestir con espíritu arequipeño. Horma ergonómica que se adapta al pie con el uso y plantillas intercambiables para que cada par evolución a tu pisada.',
  },
  {
    slug: 'mocasines',
    title: 'Mocasines',
    subtitle: 'Estilo · Suave · Diario',
    description:
      'Mocasines hechos a mano con cuero seleccionado. Para la oficina, la salida casual o el viaje: la horma se amolda y la costura queda firme como el primer día.',
  },
  {
    slug: 'iberica',
    title: 'Ibérica',
    subtitle: 'Línea viral · Cuero vacuno',
    description:
      'Nuestra línea insignia. Bota construida en cuero vacuno de primera, armada a mano en seis días. Resistente al fuego, adaptable al pie, sin remiendos: hecha para durar.',
  },
] as const

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Nadal Toffi Premium',
    category: 'Urbana Premium',
    price: 169,
    currency: 'PEN',
    swatch: '#5c3a1a',
    image: urbana1Img,
    tag: 'Más vendido',
    detail:
      'Zapatilla urbana clásica, cuero full grain curtido en Arequipa. Suela vulcanizada que no se despega.',
  },
  {
    id: 'p2',
    name: 'Monster Cuero Amarilla',
    category: 'Urbana Casual',
    price: 159,
    currency: 'PEN',
    swatch: '#3a2412',
    image: urbana2Img,
    detail:
    'Bota urbana de cuero vacuno con suela de caucho. Resistente al uso diario y a la intemperie, cómoda desde el primer día.',
  },
  {
    id: 'p3',
    name: 'Cheap Habano',
    category: 'Chutera',
    price: 165,
    currency: 'PEN',
    swatch: '#7a4a22',
    image: chuteraImg,
    tag: 'Nueva',
    detail:
      'Capellada 100% cuero vacuno y suela EVA de alta tracción. Para la pichanga seria o el entreno del club.',
  },
  {
    id: 'p4',
    name: 'Armadillo Habano',
    category: 'Botín Vírgen',
    price: 149,
    currency: 'PEN',
    swatch: '#1a0e07',
    image: ibericaImg,
    tag: 'Línea insignia',
    detail:
      'Bota insignia de la casa. Curtida en seis días, resistente al fuego, hecha para heredarse.',
  },
]

export const testimonials = [
  {
    name: 'Mateo Cervantes',
    role: 'Emprendedor mayorista · Cusco',
    quote:
      'Empecé comprando un par para mí y hoy manejo tres tiendas en provincia con producto BILLS. La gente vuelve por la durabilidad, no por moda.',
  },
  {
    name: 'Camila del Carpio',
    role: 'Clienta desde 2022',
    quote:
      'Tengo el mismo par desde hace tres años. Los cuelgo en la puerta cada domingo. Nunca se rompieron, solo se hicieron míos.',
  },
  {
    name: 'Joaquín Mamani',
    role: 'Capitán · Liga distrital Arequipa',
    quote:
      'Juego fútbol con chuteras BILLS hace dos temporadas. La suela EVA sigue viva y la capellada no se ha despegado ni una costura.',
  },
]

export const processSteps = [
  {
    n: '01',
    title: 'Selección del cuero',
    desc: 'Compramos cuero vacuno en bloque directamente de curtiembre. Inspección hoja por hoja: sin defectos ocultos, solo fibra que va a durar.',
  },
  {
    n: '02',
    title: 'Patronaje y corte',
    desc: 'Cada par tiene un patrón cortado a mano respetando la dirección de la fibra. Lo que se ve suave afuera empieza a sostenerse desde adentro.',
  },
  {
    n: '03',
    title: 'Armado a mano',
    desc: 'Costuras dobles, suela pegada y cosida, plantilla armada. Tomamos seis días por par porque no es rápido — está bien hecho.',
  },
  {
    n: '04',
    title: 'Prueba y despacho',
    desc: 'Cada par pasa una inspección de encendido de prueba, costura y horma. Solo entonces se embolsa y sale directo de Arequipa a tu puerta.',
  },
]

export const stats = [
  { v: '100%', l: 'Cuero vacuno' },
  { v: '6 días', l: 'Por par' },
  { v: '100%', l: 'Hecho a mano' },
  { v: '24/7', l: 'Envíos al Perú' },
]

export const channel = {
  whatsapp: '+51 946 395 115',
  whatsappE164: '+51946395115',
  whatsappLabel: 'Pedidos y catálogo de fábrica',
  sede: 'Asoc. José Luis Bustamante y Rivero, Cerro Colorado, Arequipa',
  origin: 'Orgullosamente arequipeños',
}
