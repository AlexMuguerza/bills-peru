import nadalImg from '../assets/collections/nadal-toffi-premium.png'
import monsterImg from '../assets/collections/monster-habano-suela02-amarillo.png'
import cheapImg from '../assets/collections/cheap-habano-suela02.png'
import armadilloImg from '../assets/collections/armadillo-habano-suela01.png'

export type Product = {
  id: string
  name: string
  category: string
  price: number
  currency: string
  swatch: string
  image: string
  tag?: string
}

export const categories = [
  {
    slug: 'oxford',
    title: 'Oxford',
    subtitle: 'Cordones · Cuero pulido',
    description:
      'La silueta clásica que define la elegancia formal. Construida sobre horma inglesa, perfecta para el protocolo sin sacrificar comodidad.',
  },
  {
    slug: 'derby',
    title: 'Derby',
    subtitle: 'Abierto · Calzado diario',
    description:
      'Versatilidad atemporal. Cordones abiertos que abrazan el pie, listos para el día a día de quien pisa fuerte sin prisa.',
  },
  {
    slug: 'loafer',
    title: 'Loafer',
    subtitle: 'Sin cordones · Tacón apilado',
    description:
      'Pura artesanía en cada costura. El slip-on reinventado con cuero vacuno seleccionado y suela de cuero apilado.',
  },
  {
    slug: 'boot',
    title: 'Boot',
    subtitle: 'Caña alta · Walk Command',
    description:
      'Bota de vestir con espíritu andino. Estructura firme, forro interior y suela Goodyear para caminar la ciudad como se debe.',
  },
  {
    slug: 'monk',
    title: 'Monk Strap',
    subtitle: 'Hebilla · Doble ajuste',
    description:
      'El detalle que decide. Hebilla metálica italiana sobre cuero full grain, para quien entiende que la sobriedad también destaca.',
  },
  {
    slug: 'mocasin',
    title: 'Mocasín',
    subtitle: 'Driver · Soft Construction',
    description:
      'Construcción blanda tipo guante. Ideal para conducir, viajar, vivir. Cuero que se adapta al pie como una segunda piel.',
  },
] as const

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Nadal Premium',
    category: 'Oxford',
    price: 689,
    currency: 'PEN',
    swatch: '#5c3a1a',
    image: nadalImg,
    tag: 'Best Seller',
  },
  {
    id: 'p2',
    name: 'Monster Yellow',
    category: 'Derby',
    price: 549,
    currency: 'PEN',
    swatch: '#3a2412',
    image: monsterImg,
  },
  {
    id: 'p3',
    name: 'Cheap',
    category: 'Loafer',
    price: 479,
    currency: 'PEN',
    swatch: '#7a4a22',
    image: cheapImg,
    tag: 'Nuevo',
  },
  {
    id: 'p4',
    name: 'Armadillo',
    category: 'Boot',
    price: 829,
    currency: 'PEN',
    swatch: '#1a0e07',
    image: armadilloImg,
  },
]

export const testimonials = [
  {
    name: 'Mateo Arispe',
    role: 'Socio Fundador · EstudioLima',
    quote:
      'Después de tres pares, dejé de comprar zapatos. La horma de Bills se amolda al pie; cada costura cuenta lo mismo que mis proyectos.',
  },
  {
    name: 'Camila Roldán',
    role: 'Editora de Moda',
    quote:
      'Lo que más destaco es el cuero: tiene memoria, brillo, envejecer bien. Es el tipo de objeto que se hereda.',
  },
  {
    name: 'Joaquín Vidal',
    role: 'Director Creativo',
    quote:
      'Los uso para todas mis reuniones. La suela cmd Leather hace ese clic discreto en cada paso: presencia sin pedir permiso.',
  },
]

export const processSteps = [
  {
    n: '01',
    title: 'Selección de cuero',
    desc: 'Cueros full grain de curtiembre peruana. Inspección manual de cada hoja, sin defectos ocultos.',
  },
  {
    n: '02',
    title: 'Patronaje y corte',
    desc: 'Patrones cortados a mano respetando la dirección natural de la fibra para una duración superior.',
  },
  {
    n: '03',
    title: 'Armado pestaña',
    desc: 'Costura Goodyear: el cuero se une a la suela mediante una pestaña y una costura doble. Garantía 5 años.',
  },
  {
    n: '04',
    title: 'Acabado final',
    desc: 'Pulido a mano con ceras naturales. Cada par se inspecciona, firma y embala individualmente.',
  },
]

export const stats = [
  { v: '100%', l: 'Cuero vacuno' },
  { v: '5 Años', l: 'Garantía Goodyear' },
  { v: '72 h', l: 'Tiempo de armado' },
  { v: '14', l: 'Pasos artesanales' },
]
