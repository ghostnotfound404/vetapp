<script setup>
import { financeModules } from '../data/site.js'
</script>

<template>
  <section class="section">
    <div class="wrap">
      <h2>Sabes cuánto entró, cuánto salió y en qué sede</h2>
      <div class="grid">
        <article class="caja">
          <h3>Caja diaria, en todos los planes</h3>
          <p>
            Abres con un monto inicial, registras egresos y depósitos, y al cerrar se descarga el
            Excel de cuadre.
          </p>
          <ul aria-label="Medios de pago">
            <li>Efectivo</li>
            <li>Yape</li>
            <li>Plin</li>
            <li>Tarjeta</li>
            <li>Transferencia</li>
          </ul>
        </article>
        <article>
          <h3>Varias sedes, cada una ordenada</h3>
          <p>
            Clientes, inventario, caja y comprobantes separados por sede, con traslados entre ellas
            y usuarios con permisos por rol.
          </p>
        </article>
        <article>
          <h3>Finanzas, en el plan Premium</h3>
          <ul class="list">
            <li v-for="m in financeModules" :key="m">{{ m }}</li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 1.25rem;
  margin-top: 3rem;
}
article {
  padding: 2rem;
  border: 1px solid var(--line);
  border-radius: var(--radius);
}
article p {
  margin-top: 0.75rem;
  color: var(--soft);
}
.caja {
  grid-row: span 2;
  display: flex;
  flex-direction: column;
  background: var(--teal-ink);
  border-color: var(--teal-ink);
  color: #fff;
}
.caja h3 {
  font-size: 1.9rem;
  color: #fff;
}
.caja p {
  color: #e3f6f7;
  font-size: 1.15rem;
}
.caja ul {
  margin-top: auto;
  padding-top: 2rem;
}
.caja li {
  display: flex;
  justify-content: space-between;
  padding-block: 0.6rem;
  border-top: 1px solid #ffffff40;
  font-size: 1.35rem;
  font-weight: 650;
}
.list {
  margin-top: 0.75rem;
  color: var(--soft);
}
.list li::before {
  content: '✓';
  margin-right: 0.6rem;
  color: var(--teal-ink);
  font-weight: 700;
}
@media (max-width: 760px) {
  .grid {
    grid-template-columns: 1fr;
  }
  .caja {
    grid-row: auto;
  }
}
</style>
