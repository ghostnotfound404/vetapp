// Única fuente de datos: la usan la página, el JSON-LD, pricing.md y llms.txt.
export const seo = {
  title: 'VetApp | Software de gestión veterinaria en Perú con SUNAT',
  description:
    'VetApp es el sistema de gestión veterinaria en Perú con historia clínica, peluquería canina, inventario, caja y boletas SUNAT. Planes desde S/ 25 al mes.',
}

export const appUrl = 'https://app.vetapp.pe'
export const contactEmail = 'soporte@vetapp.pe'
export const phone = '982 738 210'
export const telLink = 'tel:+51982738210'

export const whatsapp = (message = 'Hola, quiero una demo de VetApp.') =>
  `https://wa.me/51982738210?text=${encodeURIComponent(message)}`

export const billingPrice = 20

export const plans = [
  {
    name: 'Spa y Peluquería',
    price: 25,
    for: 'Turnos de baño, historial de cada mascota, ventas y caja para tu estética.',
    users: 1,
    clients: '2,000',
    pets: '2,500',
    storage: '2 GB',
    clinical: false,
    finance: false,
  },
  {
    name: 'Clínica Básica',
    price: 40,
    for: 'Para el consultorio que empieza: historia clínica y agenda en solo texto.',
    users: 1,
    clients: '3,000',
    pets: '4,000',
    storage: null,
    clinical: true,
    finance: false,
  },
  {
    name: 'Clínica Profesional',
    price: 60,
    for: 'Para tu equipo de hasta 4 personas, con fotos y exámenes adjuntos.',
    users: 4,
    clients: '6,000',
    pets: '8,000',
    storage: '5 GB',
    clinical: true,
    finance: false,
  },
  {
    name: 'Clínica Premium',
    price: 80,
    for: 'La clínica completa, más compras, proveedores y reportes de tu dinero.',
    users: 8,
    clients: '10,000',
    pets: '12,000',
    storage: '10 GB',
    clinical: true,
    finance: true,
  },
]

export const financeModules = [
  'Reportes de cierres de caja',
  'Resumen financiero',
  'Caja general',
  'Finanzas administrativas',
  'Compras y proveedores',
]

export const faqs = [
  {
    q: '¿Qué es VetApp?',
    a: 'VetApp es un sistema de gestión para veterinarias y spas de mascotas en Perú. Funciona en el navegador y reúne clientes, mascotas, historia clínica, peluquería, ventas, inventario y caja.',
  },
  {
    q: '¿VetApp emite boletas y facturas electrónicas a SUNAT?',
    a: `Sí. Emite boletas, facturas y notas de crédito electrónicas a través de APISUNAT. La facturación electrónica cuesta S/ ${billingPrice} al mes aparte del plan. Sin ella puedes emitir notas de venta, que son documentos internos.`,
  },
  {
    q: '¿Cuánto cuesta VetApp?',
    a: 'Los planes mensuales por sede son Spa y Peluquería S/ 25, Clínica Básica S/ 40, Clínica Profesional S/ 60 y Clínica Premium S/ 80.',
  },
  {
    q: 'Solo tengo peluquería canina, ¿me sirve?',
    a: 'Sí. El plan Spa y Peluquería es para baño y peluquería: turnos, historial de baños, ventas, inventario y caja. No incluye historia clínica, exámenes, agenda médica ni finanzas.',
  },
  {
    q: '¿Puedo manejar varias sedes?',
    a: 'Sí. Cada sede tiene sus propios clientes, mascotas, inventario, caja y comprobantes, y puedes registrar traslados entre sedes. El precio del plan es por sede.',
  },
  {
    q: '¿Qué pasa si llego al límite de clientes o mascotas?',
    a: 'Puedes ampliar tu sede con paquetes de 1,000 clientes o 1,500 mascotas. Escríbenos para conocer el costo.',
  },
  {
    q: '¿VetApp cobra con Yape o Plin?',
    a: 'VetApp no procesa el cobro: registra cómo te pagaron (efectivo, Yape, Plin, tarjeta o transferencia), incluso combinando medios en una misma venta, y lo suma en tu caja.',
  },
]
