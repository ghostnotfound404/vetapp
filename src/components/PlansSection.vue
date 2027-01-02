<script setup>
import { billingPrice, plans, whatsapp } from '../data/site.js'
</script>

<template>
  <section id="planes" class="section">
    <div class="wrap">
      <h2>Planes y precios de VetApp</h2>
      <p class="lead">Precios mensuales en soles, por sede.</p>
      <p class="all">
        <strong>Todos los planes incluyen:</strong> punto de venta, inventario y caja diaria.
      </p>
      <ul class="plans">
        <li v-for="plan in plans" :key="plan.name" :class="{ full: plan.finance }">
          <p v-if="plan.finance" class="badge">Recomendado</p>
          <h3>{{ plan.name }}</h3>
          <p class="for">{{ plan.for }}</p>
          <p class="price">
            <strong>S/ {{ plan.price }}</strong> al mes
          </p>
          <ul>
            <li>{{ plan.users }} {{ plan.users === 1 ? 'usuario' : 'usuarios' }}</li>
            <li>{{ plan.clients }} clientes y {{ plan.pets }} mascotas</li>
            <li :class="{ off: !plan.storage }">
              {{
                plan.storage
                  ? `${plan.storage} para fotos y archivos`
                  : 'Sin espacio para fotos ni archivos'
              }}
            </li>
            <li :class="{ off: !plan.clinical }">
              {{ plan.clinical ? '' : 'Sin '
              }}{{
                plan.clinical
                  ? 'Historia clínica, exámenes y agenda médica'
                  : 'historia clínica, exámenes ni agenda médica'
              }}
            </li>
            <li :class="{ off: !plan.finance }">
              {{ plan.finance ? 'Módulo de finanzas' : 'Sin módulo de finanzas' }}
            </li>
            <li>
              {{ plan.finance ? 'Soporte prioritario por WhatsApp' : 'Soporte por WhatsApp' }}
            </li>
            <li v-if="plan.finance">Solicita mejoras al sistema*</li>
          </ul>
          <p v-if="plan.finance" class="fine">
            *Cada mejora se evalúa y se cotiza aparte. No empezamos sin tu aprobación.
          </p>
          <a
            class="btn"
            :aria-label="`Quiero este plan: ${plan.name}`"
            :class="{ 'btn-ghost': !plan.finance }"
            :href="whatsapp(`Hola, me interesa el plan ${plan.name} de VetApp.`)"
            target="_blank"
            rel="noopener"
          >
            Quiero este plan
          </a>
        </li>
      </ul>
      <p class="extra">
        ¿Más de 8 usuarios o varias sedes?
        <a
          :href="whatsapp('Hola, necesito un plan para más usuarios o varias sedes.')"
          target="_blank"
          rel="noopener"
          >Escríbenos</a
        >.
      </p>
      <p class="extra">
        Facturación electrónica SUNAT: <strong>S/ {{ billingPrice }} al mes</strong>, aparte de
        cualquier plan.
      </p>
      <p class="extra">
        <a href="/precios/">Ver la tabla completa de precios</a> ·
        <a href="/como-elegir-software-veterinario/">Cómo elegir un software veterinario</a>
      </p>
    </div>
  </section>
</template>

<style scoped>
.section {
  background: var(--mist);
}
.plans {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  margin-top: 2.5rem;
}
.plans > li {
  display: flex;
  flex-direction: column;
  padding: 1.75rem 1.5rem;
  background: #fff;
  border: 2px solid transparent;
  border-radius: var(--radius);
}
.plans > li.full {
  border-color: var(--teal);
}
.for {
  margin-top: 0.4rem;
  min-height: 4.8em;
  color: var(--soft);
  font-size: 0.95rem;
}
.price {
  margin-block: 1.25rem;
  color: var(--soft);
}
.price strong {
  font-size: 2.6rem;
  color: var(--navy);
  letter-spacing: -0.03em;
}
.plans ul {
  flex: 1;
  margin-bottom: 1.5rem;
  font-size: 0.95rem;
}
.plans ul li {
  position: relative;
  padding: 0.55rem 0 0.55rem 1.5rem;
  border-top: 1px solid var(--line);
}
.plans ul li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--teal-ink);
  font-weight: 700;
}
.plans ul li.off {
  color: var(--soft);
}
.plans ul li.off::before {
  content: '–';
}
.all {
  margin-top: 1.5rem;
  color: var(--navy);
}
.plans > li {
  position: relative;
}
.badge {
  position: absolute;
  top: 0;
  right: 1.25rem;
  translate: 0 -50%;
  padding: 0.15rem 0.75rem;
  border-radius: 999px;
  background: var(--teal-ink);
  color: #fff;
  font-size: 0.8rem;
  font-weight: 700;
}
.fine {
  margin-bottom: 1.25rem;
  color: var(--soft);
  font-size: 0.85rem;
}
.extra {
  margin-top: 1.5rem;
  text-align: center;
}
@media (max-width: 980px) {
  .plans {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 560px) {
  .plans {
    grid-template-columns: 1fr;
  }
  .for {
    min-height: 0;
  }
}
</style>
