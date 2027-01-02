// Páginas de apoyo a la compra. Los precios salen de site.js para no repetirlos.
import { billingPrice, plans } from './site.js'

const yes = (v) => (v ? 'Sí' : 'No')

export const resources = [
  {
    path: '/precios/',
    name: 'Precios',
    title: 'Precio de software veterinario en Perú: desde S/ 25',
    description: `Precios de VetApp en soles: planes de S/ 25 a S/ 80 al mes por sede y facturación electrónica SUNAT a S/ ${billingPrice}. Compara usuarios, límites y módulos.`,
    h1: 'Precios del software veterinario VetApp',
    intro:
      'Precios mensuales en soles y por sede, publicados para que compares antes de escribirnos.',
    plan: `Todos los planes incluyen punto de venta, inventario, caja diaria y soporte por WhatsApp. La facturación electrónica es aparte: S/ ${billingPrice} al mes.`,
    sections: [
      {
        h: 'Comparación de planes',
        table: {
          head: [
            'Plan',
            'Al mes',
            'Usuarios',
            'Clientes',
            'Mascotas',
            'Archivos',
            'Historia clínica',
            'Finanzas',
          ],
          rows: plans.map((p) => [
            p.name,
            `S/ ${p.price}`,
            String(p.users),
            p.clients,
            p.pets,
            p.storage ?? 'No',
            yes(p.clinical),
            yes(p.finance),
          ]),
        },
      },
      {
        h: 'Cuánto pagarías con boletas electrónicas',
        list: plans.map((p) => `${p.name}: S/ ${p.price + billingPrice} al mes por sede.`),
      },
      {
        h: 'Qué plan elegir',
        list: [
          'Solo baños y cortes: Spa y Peluquería.',
          'Un veterinario que registra en texto: Clínica Básica.',
          'Hasta 4 personas que adjuntan fotos y exámenes: Clínica Profesional.',
          'Hasta 8 personas con compras, proveedores y reportes de dinero: Clínica Premium.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿El precio es por usuario o por sede?',
        a: 'Por sede. Cada plan incluye un número de usuarios: 1, 1, 4 u 8.',
      },
      {
        q: '¿Qué pasa si supero el límite de clientes o mascotas?',
        a: 'Puedes ampliar tu sede con paquetes de 1,000 clientes o 1,500 mascotas. Escríbenos para conocer el costo.',
      },
      {
        q: '¿Hay reembolso?',
        a: 'Puedes pedirlo dentro de los 7 días de contratar. Las condiciones de la devolución total o parcial están en los términos.',
      },
    ],
  },
  {
    path: '/como-elegir-software-veterinario/',
    name: 'Cómo elegir software',
    title: 'Cómo elegir un software veterinario en Perú | VetApp',
    description:
      'Siete preguntas para comparar sistemas veterinarios antes de pagar: SUNAT, precio real, límites, peluquería, caja, soporte y tus datos.',
    h1: 'Cómo elegir un software veterinario en Perú',
    intro:
      'Estas preguntas sirven para cualquier proveedor, incluido VetApp. Pide que te muestren cada respuesta en pantalla y por escrito.',
    plan: `VetApp cuesta desde S/ 25 al mes por sede, y la facturación electrónica S/ ${billingPrice} aparte.`,
    sections: [
      {
        h: '1. ¿Emite boletas y facturas a SUNAT desde la venta?',
        p: 'Pregunta con qué proveedor emite, si la nota de crédito está incluida y cuánto cuesta. VetApp emite a través de APISUNAT, con notas de crédito, como adicional mensual.',
      },
      {
        h: '2. ¿Cuánto pagarás en total al mes?',
        p: 'Suma plan, facturación, usuarios extra y sedes. Un precio bajo puede cambiar mucho cuando agregas a la segunda persona del equipo.',
      },
      {
        h: '3. ¿Qué límites tiene?',
        p: 'Revisa cuántos clientes, mascotas y usuarios admite y cuánto espacio da para fotos y exámenes. En VetApp, el plan clínico más económico guarda solo texto.',
      },
      {
        h: '4. ¿Se adapta a lo que haces?',
        p: 'Una peluquería necesita turnos y alertas de comportamiento; una clínica, historia, vacunas y próximas citas. Pide una demostración con un caso tuyo.',
      },
      {
        h: '5. ¿Cómo cuadra la caja y el inventario?',
        p: 'Comprueba que una venta descuente el stock y que puedas separar efectivo, Yape, Plin y tarjeta. VetApp registra el medio de pago, pero no cobra por ti.',
      },
      {
        h: '6. ¿Quién responde cuando algo falla?',
        p: 'Pregunta por el canal, el horario y si el soporte se paga aparte.',
      },
      {
        h: '7. ¿Qué pasa con tus datos si te vas?',
        p: 'Pide que te expliquen dónde se guardan, cuánto tiempo se conservan y cómo puedes obtener una copia. Léelo en los términos antes de contratar.',
      },
    ],
    faqs: [
      {
        q: '¿Conviene un sistema veterinario o uno de ventas genérico?',
        a: 'Un sistema de ventas cobra y controla stock. Si además necesitas historia clínica, vacunas o turnos de baño por mascota, te conviene uno hecho para veterinarias.',
      },
    ],
  },
]
