import { gaId } from '../analytics.js'

export const updated = '2 de enero de 2027'

const privacy = {
  path: '/privacidad/',
  title: 'Política de privacidad',
  description: 'Cómo VetApp trata los datos personales según la Ley N° 29733 del Perú.',
  intro:
    'Esta política explica qué datos personales tratamos, para qué y cómo ejercer tus derechos, conforme a la Ley N° 29733, Ley de Protección de Datos Personales, y su Reglamento (D.S. N° 016-2024-JUS).',
  sections: [
    {
      h: '1. Dos situaciones distintas',
      p: [
        'Somos titulares del banco de datos respecto de quienes nos contactan o contratan VetApp (veterinarias, spas y sus usuarios).',
        'Respecto de los datos que cada veterinaria registra sobre sus propios clientes, la veterinaria es la titular del banco de datos y VetApp actúa como encargado del tratamiento: los trata por cuenta de ella y según sus instrucciones. Si eres cliente de una veterinaria, dirige tu solicitud a esa veterinaria.',
      ],
    },
    {
      h: '2. Qué datos tratamos',
      ul: [
        'Contacto comercial: nombre, teléfono y lo que nos escribas por WhatsApp o llamada.',
        'Cuenta y contratación: nombre y correo de los usuarios, datos del negocio (razón social, RUC, dirección, teléfono, logo) y plan contratado.',
        'Registrados por la veterinaria: datos de sus clientes (como nombre, DNI o RUC, teléfono y dirección), de las mascotas, historia clínica, archivos adjuntos, ventas y comprobantes.',
      ],
    },
    {
      h: '3. Para qué los usamos',
      ul: [
        'Responder consultas y mostrar una demo.',
        'Prestar el servicio contratado, dar soporte y cobrar el plan.',
        'Emitir comprobantes electrónicos cuando se contrata ese adicional.',
        'Cumplir obligaciones legales.',
      ],
      p: [
        'No vendemos datos personales. Los datos necesarios para crear la cuenta son obligatorios: sin ellos no podemos prestar el servicio. Los demás son opcionales. No tomamos decisiones automatizadas ni elaboramos perfiles sobre las personas.',
      ],
    },
    {
      h: '4. Quién más recibe datos y transferencias al extranjero',
      p: [
        'Usamos proveedores que tratan datos solo para prestar el servicio. Algunos procesan o almacenan información fuera del Perú (flujo transfronterizo):',
      ],
      ul: [
        'Cloudflare R2: almacenamiento de archivos.',
        'Resend: envío de correos del sistema.',
        'APISUNAT: emisión de comprobantes electrónicos ante SUNAT.',
        'Decolecta: consulta de datos a partir del DNI o RUC.',
        'WhatsApp (Meta): si nos escribes por ese medio.',
        'Servidor del sistema: ubicado en Canadá.',
      ],
    },
    {
      h: '5. Cuánto tiempo se conservan',
      p: [
        'Conservamos los datos mientras dure el servicio. Terminado el contrato, los datos registrados por la veterinaria se conservan 6 meses para que pueda recuperarlos, y luego se eliminan, salvo que una norma obligue a conservarlos.',
      ],
    },
    {
      h: '6. Seguridad e incidentes',
      p: [
        'La información de cada sede está separada de las demás, el acceso requiere usuario y contraseña con permisos por rol, y las credenciales de facturación electrónica se guardan cifradas.',
        'Si ocurre un incidente de seguridad con datos que tratamos por encargo, avisamos de inmediato a la veterinaria. Cuando somos responsables y la ley lo exige, notificamos a la Autoridad Nacional de Protección de Datos Personales dentro de las 48 horas y a los afectados.',
      ],
    },
    {
      h: '7. Tus derechos',
      p: [
        'Puedes pedir información, acceso, rectificación, cancelación y oposición, así como revocar tu consentimiento y solicitar los demás derechos que reconoce la ley. Escribe a soporte@vetapp.pe indicando tu nombre, el documento que acredite tu identidad (o la representación), lo que pides y un medio para responderte.',
        'Plazos máximos de respuesta, desde el día siguiente a la solicitud: 8 días para información, 20 días para acceso y 10 días para rectificación, cancelación u oposición.',
        'Si no quedas conforme, puedes reclamar ante la Autoridad Nacional de Protección de Datos Personales del Ministerio de Justicia y Derechos Humanos.',
      ],
    },
    {
      h: '8. Cookies',
      p: [
        gaId
          ? 'Si aceptas el aviso, esta web usa Google Analytics para medir qué páginas se visitan y qué botones de contacto se pulsan. Google instala cookies y trata esos datos en sus servidores, fuera del Perú. No usamos cookies de publicidad. Puedes rechazarlas o cambiar tu elección en «Preferencias de cookies», al pie de la página.'
          : 'Esta web no usa cookies de analítica ni de publicidad.',
        'La web no tiene formularios. El sistema VetApp usa cookies necesarias para mantener tu sesión iniciada.',
      ],
    },
    {
      h: '9. Cambios',
      p: [
        'Publicaremos aquí cualquier cambio con su fecha. Si un cambio amplía el uso de los datos, pediremos el consentimiento que corresponda.',
      ],
    },
  ],
}

const terms = {
  path: '/terminos/',
  title: 'Términos y condiciones',
  description: 'Condiciones de contratación y uso de VetApp en el Perú.',
  intro:
    'Estas condiciones regulan la contratación y el uso de VetApp. Al contratar un plan, las aceptas.',
  sections: [
    {
      h: '1. El servicio',
      p: [
        'VetApp es un sistema web de gestión para veterinarias y spas de mascotas. Las funciones y límites dependen del plan contratado, según lo publicado en la página de planes al momento de contratar.',
      ],
    },
    {
      h: '2. Precios y pagos',
      ul: [
        'Los precios son mensuales, en soles y por sede.',
        'La facturación electrónica y las ampliaciones de clientes o mascotas se cobran aparte.',
        'Los cambios de precio se avisan con 30 días de anticipación.',
        'Puedes pedir un reembolso como máximo 7 días después de haber contratado el sistema. La devolución se hace en el plazo de una semana.',
        'Reembolso total: si no has emitido comprobantes electrónicos ni se ha realizado ningún trabajo a medida para ti.',
        'Reembolso parcial: si ya emitiste comprobantes electrónicos o se realizó un trabajo a medida que aprobaste. Se descuenta el costo de la facturación electrónica y del trabajo realizado, y se devuelve el resto.',
      ],
    },
    {
      h: '3. Vencimiento y suspensión',
      p: [
        'Si el periodo contratado vence sin renovarse, hay una prórroga (7 días, salvo que se acuerde otro plazo). Terminada la prórroga, el acceso de la sede se suspende hasta regularizar el pago.',
      ],
    },
    {
      h: '4. Soporte y mejoras',
      ul: [
        'El soporte se brinda por WhatsApp. El plan Clínica Premium tiene atención prioritaria.',
        'En Clínica Premium se pueden solicitar mejoras al sistema. Cada una se evalúa, puede no ser aceptada y se cotiza aparte. No se empieza sin la aprobación del cliente.',
      ],
    },
    {
      h: '5. Responsabilidades del cliente',
      ul: [
        'Cuidar sus usuarios y contraseñas.',
        'Registrar información veraz y revisar los comprobantes antes de emitirlos.',
        'Informar a sus propios clientes y obtener los consentimientos que exige la ley para tratar sus datos.',
        'No usar el sistema para fines ilícitos ni intentar acceder a información de terceros.',
      ],
    },
    {
      h: '6. Comprobantes electrónicos',
      p: [
        'La emisión ante SUNAT se realiza a través de APISUNAT y depende también de la disponibilidad de ese servicio y de SUNAT. El cliente es el emisor y responsable tributario de sus comprobantes.',
      ],
    },
    {
      h: '7. Información clínica',
      p: [
        'VetApp registra información; no da diagnósticos ni reemplaza el criterio del médico veterinario.',
      ],
    },
    {
      h: '8. Datos y propiedad',
      p: [
        'La información que registra el cliente le pertenece y puede solicitar una copia. El tratamiento de datos personales se rige por la Política de privacidad. El software VetApp y su marca pertenecen al proveedor.',
        'Como encargado del tratamiento, VetApp trata los datos solo para prestar el servicio, no los transfiere sin autorización salvo lo descrito en la Política de privacidad, y los elimina al terminar el contrato y vencer el plazo de conservación.',
      ],
    },
    {
      h: '9. Disponibilidad',
      p: [
        'Procuramos que el servicio esté disponible de forma continua, pero puede interrumpirse por mantenimiento, fallas de terceros o causas de fuerza mayor. Nada en estas condiciones limita los derechos que la ley peruana reconoce al consumidor.',
      ],
    },
    {
      h: '10. Ley aplicable y reclamos',
      p: [
        'Se aplica la ley peruana. Puedes presentar tu reclamo a través de nuestros canales de contacto y del Libro de Reclamaciones, conforme a la Ley N° 29571, Código de Protección y Defensa del Consumidor. Esto no impide acudir a Indecopi.',
      ],
    },
  ],
}

export const legalPages = [terms, privacy]
