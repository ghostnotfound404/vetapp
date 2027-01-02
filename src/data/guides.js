// Páginas para búsquedas concretas. Solo describen funciones que existen en vetapp-SaaS.
export const guides = [
  {
    path: '/sistema-gestion-veterinaria/',
    name: 'Gestión veterinaria',
    title: 'Sistema de gestión veterinaria en Perú | VetApp',
    description:
      'Sistema de gestión veterinaria en la nube para clínicas y spas en Perú: clientes con DNI, historia clínica, peluquería, inventario, caja y SUNAT.',
    h1: 'Sistema de gestión veterinaria para clínicas y spas en Perú',
    intro:
      'VetApp ordena la recepción, el consultorio, la peluquería y la caja de tu veterinaria en un solo sistema web, sin instalar programas.',
    plan: 'Planes mensuales por sede desde S/ 25 (Spa y Peluquería) y S/ 40 (Clínica Básica) hasta S/ 80 (Clínica Premium).',
    sections: [
      {
        h: 'Recepción rápida con consulta por DNI',
        p: 'Registras dueños y mascotas en una sola ficha. Al escribir el DNI o RUC, los datos del cliente se autocompletan para atender sin demoras.',
      },
      {
        h: 'Atención clínica y turnos de baño',
        p: 'Cada mascota guarda sus consultas, vacunas, desparasitaciones, antipulgas, cirugías, exámenes, agenda médica e historial de peluquería según tu plan.',
      },
      {
        h: 'Ventas, inventario, caja y SUNAT',
        p: 'Cobras productos y servicios descontando el stock al instante, cuadras tu caja diaria en Excel y, si activas la facturación electrónica, emites boletas y facturas a SUNAT desde la misma venta.',
      },
      {
        h: 'Una o varias sedes con permisos por rol',
        p: 'Cada sede maneja sus propios clientes, inventario, caja y series de comprobantes, con registro de traslados entre sedes y accesos por rol para tu equipo.',
      },
    ],
    faqs: [
      {
        q: '¿Necesito instalar algún programa en mi computadora?',
        a: 'No. VetApp funciona directamente en el navegador web, por lo que puedes entrar desde la computadora de recepción, el consultorio o tu casa.',
      },
      {
        q: '¿Qué plan necesito para una clínica veterinaria completa?',
        a: 'Desde Clínica Básica (S/ 40 al mes) tienes historia clínica y agenda en texto. Con Clínica Profesional (S/ 60) sumas hasta 4 usuarios y 5 GB para fotos y exámenes, y con Clínica Premium (S/ 80) agregas 8 usuarios, 10 GB y el módulo de finanzas.',
      },
    ],
  },
  {
    path: '/software-peluqueria-canina/',
    name: 'Peluquería canina',
    title: 'Software para peluquería canina en Perú | VetApp',
    description:
      'Agenda turnos de baño, guarda fotos de antes y después, anota el comportamiento de cada mascota y cobra. Plan desde S/ 25 al mes.',
    h1: 'Software para peluquería canina y spa de mascotas',
    intro:
      'VetApp guarda tus turnos de baño y lo que pasó en cada uno, para que quien reciba a la mascota la próxima vez sepa cómo tratarla.',
    plan: 'El plan Spa y Peluquería cuesta S/ 25 al mes por sede: 1 usuario, 2,000 clientes, 2,500 mascotas y 2 GB para fotos.',
    sections: [
      {
        h: 'Turnos con fecha, hora y servicio',
        img: {
          src: '/capturas/agenda-peluqueria.webp',
          w: 1012,
          h: 468,
          alt: 'Agenda de turnos de peluquería canina en VetApp con hora, mascota, dueño, servicio y estado',
          caption: 'La agenda del día, con el estado de cada turno. Datos de ejemplo.',
        },
        p: 'Buscas la mascota por su nombre o por el DNI del dueño y programas el turno con los servicios pedidos, el estado, las observaciones del cliente y, si quieres, el groomer responsable. Al atenderla, conviertes el turno en historial sin volver a escribirlo.',
      },
      {
        h: 'Avisos antes de meterla a la tina',
        p: 'En cada atención puedes marcar si muerde, si es agresiva, si hay que tener cuidado o si no se debe volver a recibir. También anotas el peso y las observaciones.',
      },
      {
        h: 'Fotos de antes y después',
        p: 'Adjuntas las fotografías al historial del baño y quedan junto a la mascota.',
      },
      {
        h: 'Cobro, stock y caja',
        p: 'Cobras servicios y productos en el punto de venta, combinando efectivo, Yape, Plin, tarjeta o transferencia. El stock de lo vendido se descuenta y todo entra en tu caja del día.',
      },
      {
        h: 'El historial de cada baño',
        img: {
          src: '/capturas/historial-banos.webp',
          w: 1012,
          h: 500,
          alt: 'Historial de baños en VetApp con fecha, mascota, dueño, servicio y alerta de comportamiento',
          caption:
            'El historial marca con una alerta a las mascotas que necesitan cuidado. Datos de ejemplo.',
        },
        p: 'Cada atención queda con su fecha, la mascota, el dueño, el servicio y el groomer. Si anotaste que muerde o que hay que tener cuidado, la alerta aparece en la lista, así quien recibe a la mascota lo ve antes de empezar.',
      },
    ],
    faqs: [
      {
        q: '¿El plan para peluquería incluye historia clínica?',
        a: 'No. El plan Spa y Peluquería no incluye historia clínica, exámenes, agenda médica ni finanzas. Para atender consultas necesitas un plan de clínica.',
      },
      {
        q: '¿Puedo emitir boletas por los baños?',
        a: 'Sí, con el adicional de facturación electrónica a S/ 20 al mes. Sin él puedes emitir notas de venta.',
      },
      {
        q: '¿Cómo sé en qué va cada turno?',
        a: 'Cada turno tiene un estado: programado, en proceso, finalizado o cancelado. La agenda se filtra por fecha, así ves de un vistazo lo que queda del día.',
      },
    ],
  },
  {
    path: '/facturacion-electronica-veterinaria/',
    name: 'Facturación electrónica',
    title: 'Facturación electrónica para veterinarias (SUNAT) | VetApp',
    description:
      'Emite boletas, facturas y notas de crédito electrónicas desde el punto de venta de tu veterinaria. S/ 20 al mes adicionales a tu plan.',
    h1: 'Facturación electrónica SUNAT para veterinarias',
    intro:
      'Con VetApp, la boleta sale de la misma venta donde registraste la consulta, la vacuna o el baño. La emisión se hace a través de APISUNAT.',
    plan: 'La facturación electrónica cuesta S/ 20 al mes y se suma a cualquier plan, desde S/ 25 al mes por sede.',
    sections: [
      {
        h: 'Qué comprobantes puedes emitir',
        list: [
          'Boleta electrónica.',
          'Factura electrónica, para clientes con RUC.',
          'Nota de crédito para anulaciones y devoluciones.',
          'Nota de venta, que es interna y no se envía a SUNAT.',
        ],
      },
      {
        h: 'Cómo funciona una venta',
        img: {
          src: '/capturas/boleta-punto-de-venta.webp',
          w: 1012,
          h: 580,
          alt: 'Punto de venta de VetApp armando una boleta electrónica con consulta, vacuna y baño, total S/ 190 con IGV',
          caption:
            'Una boleta antes de emitirse, con sus servicios, el IGV y la serie. Datos de ejemplo.',
        },
        p: 'Abres tu caja, agregas servicios y productos, eliges boleta o factura y registras el pago, que puede combinar efectivo y Yape. El stock se descuenta y el comprobante se envía.',
      },
      {
        h: 'Estado del comprobante',
        p: 'La venta muestra si el comprobante está pendiente, aceptado, rechazado o en excepción. VetApp vuelve a consultar los pendientes automáticamente.',
      },
      {
        h: 'Series y tickets',
        p: 'Cada sede tiene sus series, y dos cajeros no pueden tomar el mismo número. Los comprobantes se imprimen en formato de ticket de 80 mm.',
      },
      {
        h: 'IGV, serie y correlativo a la vista',
        p: 'Antes de emitir ves el subtotal, el IGV de 18 % y el total, además de la serie y el número que tomará el comprobante. Puedes anotar el correo del cliente y, en boletas menores a S/ 700, el DNI es opcional.',
      },
      {
        h: 'Imprimir y descargar después',
        p: 'Desde el listado de ventas vuelves a imprimir el ticket de 80 mm, descargas el XML del comprobante electrónico o emites la nota de crédito, sin registrar la venta otra vez.',
      },
    ],
    faqs: [
      {
        q: '¿Qué necesito para emitir?',
        a: 'Tu RUC, la facturación electrónica activada y las series registradas para tu sede. Escríbenos y te indicamos cómo configurarlo.',
      },
      {
        q: '¿Puedo anular una boleta ya emitida?',
        a: 'Sí, con una nota de crédito desde el listado de ventas. La devolución de dinero queda registrada en caja.',
      },
      {
        q: '¿Puedo cobrar una venta con dos medios de pago?',
        a: 'Sí. Registras cuánto se pagó con cada medio, por ejemplo una parte con Yape y el resto en efectivo, y el comprobante sale por el total.',
      },
    ],
  },
  {
    path: '/historia-clinica-veterinaria/',
    name: 'Historia clínica',
    title: 'Software de historia clínica veterinaria en Perú | VetApp',
    description:
      'Historia clínica veterinaria con consultas, vacunas, desparasitaciones, cirugías, exámenes y próximas citas. Desde S/ 40 al mes por sede.',
    h1: 'Historia clínica veterinaria por mascota',
    intro:
      'Todo lo que le hiciste a cada paciente queda en su ficha, sin buscar en cuadernos ni carpetas.',
    plan: 'La historia clínica está desde el plan Clínica Básica, a S/ 40 al mes por sede, solo en texto. Para adjuntar fotos y archivos necesitas Clínica Profesional (S/ 60) o Premium (S/ 80).',
    sections: [
      {
        h: 'Qué registra una consulta',
        img: {
          src: '/capturas/historia-clinica-mascota.webp',
          w: 1012,
          h: 714,
          alt: 'Historia clínica de una mascota en VetApp con datos del paciente, conteo de consultas y vacunas y línea de tiempo',
          caption: 'La ficha de un paciente con su línea de tiempo. Datos de ejemplo.',
        },
        list: [
          'Motivo de atención y anamnesis.',
          'Temperatura, peso, frecuencias cardiaca y respiratoria, deshidratación y llenado capilar.',
          'Examen clínico y diagnóstico.',
          'Exámenes auxiliares, tratamiento y receta.',
          'Próxima cita, que aparece en el calendario.',
        ],
      },
      {
        h: 'Vacunas y controles preventivos',
        p: 'Las vacunas, desparasitaciones y antipulgas tienen su propio registro dentro de la historia de la mascota.',
      },
      {
        h: 'Cirugías',
        p: 'Guardas diagnóstico preoperatorio, equipo quirúrgico, tratamiento intraoperatorio y constantes antes y después.',
      },
      {
        h: 'Exámenes y notas',
        p: 'Los exámenes complementarios se registran con sus archivos en los planes con almacenamiento, y puedes dejar notas clínicas rápidas.',
      },
      {
        h: 'Toda la vida clínica en una pantalla',
        p: 'La ficha reúne los datos de la mascota y de su dueño, cuántas consultas, vacunas, desparasitaciones, antipulgas y cirugías tiene, y una línea de tiempo con cada atención, su peso, temperatura y próxima cita.',
      },
      {
        h: 'De recepción al consultorio',
        p: 'Desde la misma ficha envías al paciente a la cola médica o creas un registro nuevo. El veterinario ve quién está esperando y abre su historia sin volver a buscarlo.',
      },
    ],
    faqs: [
      {
        q: '¿La historia clínica reemplaza el criterio del veterinario?',
        a: 'No. VetApp registra la información; el diagnóstico y el tratamiento los decide el médico veterinario.',
      },
      {
        q: '¿Cuántas mascotas puedo registrar?',
        a: 'Desde 4,000 en Clínica Básica hasta 12,000 en Clínica Premium, y puedes ampliar con paquetes adicionales.',
      },
      {
        q: '¿Puedo ver las atenciones anteriores durante una consulta?',
        a: 'Sí. La historia ordena las atenciones por fecha en una línea de tiempo y desde ahí puedes abrir o corregir cada registro.',
      },
    ],
  },
  {
    path: '/inventario-punto-de-venta-veterinaria/',
    name: 'Inventario y caja',
    title: 'Punto de venta e inventario para veterinarias en Perú | VetApp',
    description:
      'Controla stock de medicamentos y alimentos, vende con código de barras, registra pagos con Yape o Plin y descarga tu cuadre de caja en Excel.',
    h1: 'Punto de venta, inventario y caja diaria para veterinarias',
    intro:
      'Todos los planes de VetApp incluyen mostrador de ventas, control de stock y cierre de caja para que tus cuentas cuadren todos los días.',
    plan: 'Incluido en todos los planes de VetApp, desde S/ 25 al mes por sede. El módulo de compras, proveedores y finanzas avanzadas está en Clínica Premium (S/ 80).',
    sections: [
      {
        h: 'Ventas rápidas con código de barras',
        p: 'Cobras consultas, baños, medicamentos y accesorios en una misma venta, buscando por nombre o con lector de código de barras. El stock de cada producto se descuenta solo.',
      },
      {
        h: 'Stock mínimo y traslados entre sedes',
        p: 'Defines alertas de stock mínimo para saber qué reponer a tiempo y, si tienes más de un local, registras traslados de mercadería entre tus sedes.',
      },
      {
        h: 'Pagos combinados: efectivo, Yape, Plin y tarjeta',
        p: 'Registras cómo te pagó el cliente, incluso combinando dos o más medios en una sola atención (por ejemplo, una parte con Yape y el resto en efectivo).',
      },
      {
        h: 'Caja diaria y cuadre en Excel',
        p: 'Abres turno con un monto inicial, anotas egresos o depósitos del día y al cerrar descargas el Excel de cuadre detallado por medio de pago.',
      },
    ],
    faqs: [
      {
        q: '¿Puedo usarlo si vendo productos de pet shop junto con mis servicios?',
        a: 'Sí. En una misma venta puedes sumar alimentos, medicamentos o accesorios del inventario junto con consultas o baños.',
      },
      {
        q: '¿Cómo llevo el control de compras y proveedores?',
        a: 'El plan Clínica Premium incluye compras y proveedores, caja general, reportes de cierres de caja, resumen financiero y finanzas administrativas.',
      },
    ],
  },
]
