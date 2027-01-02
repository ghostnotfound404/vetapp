<script setup>
const steps = [
  {
    place: 'Recepción',
    title: 'El cliente llega y ya está registrado',
    text: 'Dueños y mascotas en una sola ficha. Escribes el DNI y los datos se autocompletan desde RENIEC.',
    tags: ['Clientes', 'Mascotas', 'Consulta por DNI'],
    link: ['/sistema-gestion-veterinaria/', 'Ver el sistema de gestión veterinaria'],
  },
  {
    place: 'Consultorio',
    title: 'La historia clínica completa de cada mascota',
    text: 'Consultas, vacunas, desparasitaciones, antipulgas, cirugías, exámenes y notas, con la próxima cita en el calendario.',
    tags: ['Historia clínica', 'Exámenes', 'Agenda médica'],
    link: ['/historia-clinica-veterinaria/', 'Ver la historia clínica veterinaria'],
    note: 'Desde el plan Clínica Básica',
  },
  {
    place: 'Peluquería',
    title: 'Turnos de baño sin cuaderno',
    link: ['/software-peluqueria-canina/', 'Ver el software para peluquería canina'],
    text: 'Programas el turno y cada atención queda en el historial de baños de la mascota.',
    tags: ['Turnos programados', 'Historial de baños'],
  },
  {
    place: 'Mostrador',
    title: 'Vendes y el stock se descuenta solo',
    text: 'Punto de venta de productos y servicios, con código de barras, stock mínimo y pagos combinados como efectivo más Yape.',
    tags: ['Punto de venta', 'Inventario', 'Pagos mixtos'],
    link: ['/inventario-punto-de-venta-veterinaria/', 'Ver punto de venta e inventario'],
  },
]
</script>

<template>
  <section id="funciones" class="section">
    <div class="wrap">
      <h2>Un día en tu veterinaria, de la puerta a la caja</h2>
      <ol>
        <li v-for="step in steps" :key="step.place">
          <p class="place">{{ step.place }}</p>
          <div class="body">
            <h3>{{ step.title }}</h3>
            <p class="text">{{ step.text }}</p>
            <ul aria-label="Módulos">
              <li v-for="tag in step.tags" :key="tag">{{ tag }}</li>
            </ul>
            <p v-if="step.note" class="note">{{ step.note }}</p>
            <a v-if="step.link" class="more" :href="step.link[0]">{{ step.link[1] }} →</a>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
ol {
  margin-top: 3rem;
}
ol > li {
  display: grid;
  grid-template-columns: 220px 1fr;
}
.place {
  padding-top: 0.1rem;
  font-size: 1.4rem;
  font-weight: 800;
  color: var(--teal-ink);
  letter-spacing: -0.02em;
}
.body {
  position: relative;
  padding: 0 0 3rem 2.5rem;
  border-left: 2px solid var(--line);
}
.body::before {
  content: '';
  position: absolute;
  left: -9px;
  top: 0.45rem;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--teal);
  box-shadow: 0 0 0 6px #fff;
}
ol > li:last-child .body {
  padding-bottom: 0;
}
.text {
  margin-top: 0.5rem;
  max-width: 60ch;
  color: var(--soft);
}
ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
}
ul li {
  padding: 0.25rem 0.75rem;
  border-radius: 6px;
  background: var(--mist);
  color: var(--navy);
  font-size: 0.9rem;
  font-weight: 550;
}
.more {
  display: inline-block;
  margin-top: 0.75rem;
  padding-block: 0.25rem;
  font-weight: 650;
}
.note {
  margin-top: 0.75rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--teal-ink);
}
@media (max-width: 700px) {
  ol > li {
    grid-template-columns: 1fr;
  }
  .place {
    margin-left: 1.5rem;
    margin-bottom: 0.4rem;
  }
  .body {
    padding-left: 1.5rem;
  }
  .body::before {
    top: -1.6rem;
  }
}
</style>
