<script setup>
import { billingPrice } from '../data/site.js'

const docs = [
  ['Boleta electrónica', 'Para tus clientes del día a día. Se envía a SUNAT.'],
  ['Factura electrónica', 'Para clientes con RUC. Se envía a SUNAT.'],
  ['Nota de crédito', 'Anulaciones y devoluciones, con la salida de dinero registrada en caja.'],
  [
    'Nota de venta',
    'Documento interno con ticket de 80 mm. No se envía a SUNAT y no requiere el adicional.',
  ],
]
</script>

<template>
  <section id="sunat" class="section">
    <div class="wrap grid">
      <div>
        <h2>Facturación electrónica SUNAT dentro del punto de venta</h2>
        <p class="lead">
          No vuelves a digitar la venta en otro programa. VetApp emite a través de APISUNAT y te
          muestra si el comprobante está pendiente, aceptado o rechazado.
        </p>
        <p class="price">
          <strong>S/ {{ billingPrice }}</strong> al mes, aparte de tu plan
        </p>
        <a class="more" href="/facturacion-electronica-veterinaria/">
          Ver la facturación electrónica para veterinarias →
        </a>
      </div>
      <dl>
        <div v-for="[name, text] in docs" :key="name">
          <dt>{{ name }}</dt>
          <dd>{{ text }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.section {
  background: var(--mist);
}
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(2rem, 6vw, 5rem);
  align-items: start;
}
.more {
  display: inline-block;
  margin-top: 1rem;
  padding-block: 0.25rem;
  font-weight: 650;
}
.price {
  margin-top: 2rem;
  color: var(--soft);
}
.price strong {
  display: block;
  font-size: 3.5rem;
  line-height: 1.1;
  color: var(--navy);
  letter-spacing: -0.03em;
}
dl {
  margin: 0;
  background: #fff;
  border-radius: var(--radius);
  padding: 0.5rem 1.75rem;
}
dl div {
  padding-block: 1.25rem;
  border-bottom: 1px solid var(--line);
}
dl div:last-child {
  border-bottom: 0;
}
dt {
  font-weight: 700;
  color: var(--navy);
}
dd {
  margin: 0.25rem 0 0;
  color: var(--soft);
}
@media (max-width: 820px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
