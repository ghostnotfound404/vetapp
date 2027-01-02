<script setup>
import { appUrl, whatsapp } from '../data/site.js'

const items = [
  ['Consulta general', '50.00'],
  ['Vacuna séxtuple', '75.00'],
  ['Baño y corte', '65.00'],
]
</script>

<template>
  <section class="hero">
    <div class="wrap grid">
      <div>
        <h1>Software de gestión veterinaria en Perú con <em>boletas SUNAT</em></h1>
        <p class="sub">
          VetApp reúne historia clínica, peluquería canina, punto de venta, inventario y caja en un
          solo sistema. Atiendes, cobras y el comprobante sale desde la misma pantalla.
        </p>
        <div class="actions">
          <a class="btn primary" :href="whatsapp()" target="_blank" rel="noopener"
            >Pedir demo por WhatsApp</a
          >
          <a class="btn secondary" href="#planes">Ver planes desde S/ 25</a>
        </div>
        <p class="client">¿Ya eres cliente? <a :href="appUrl">Inicia sesión</a></p>
      </div>

      <figure>
        <div class="ticket">
          <p class="shop">VETERINARIA DE EJEMPLO</p>
          <p class="doc">Boleta electrónica B001-00000123</p>
          <p class="pet">Paciente: Luna</p>
          <ul>
            <li v-for="([name, price], i) in items" :key="name" class="row" :style="{ '--i': i }">
              <span>{{ name }}</span><span>{{ price }}</span>
            </li>
          </ul>
          <p class="row total" style="--i: 3"><span>Total S/</span><span>190.00</span></p>
          <p class="row" style="--i: 4"><span>Yape</span><span>100.00</span></p>
          <p class="row" style="--i: 5"><span>Efectivo</span><span>90.00</span></p>
          <p class="stamp">Enviada a SUNAT</p>
        </div>
        <figcaption>Ejemplo ilustrativo, no es un comprobante real.</figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.hero {
  background: var(--navy);
  color: #fff;
  overflow: hidden;
}
.grid {
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  align-items: center;
  gap: clamp(2rem, 6vw, 5rem);
  padding-block: clamp(3.5rem, 8vw, 6rem);
}
h1 {
  color: #fff;
  font-size: clamp(2.4rem, 5.6vw, 4.25rem);
  font-weight: 850;
  letter-spacing: -0.04em;
  line-height: 1.04;
}
em {
  font-style: normal;
  color: var(--aqua);
}
.sub {
  margin-top: 1.5rem;
  max-width: 48ch;
  font-size: 1.2rem;
  color: #cfdcef;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2.25rem;
}
.primary {
  background: var(--aqua);
  border-color: var(--aqua);
  color: var(--navy);
}
.primary:hover {
  background: #fff;
  border-color: #fff;
}
.secondary {
  background: transparent;
  border-color: #52709c;
}
.secondary:hover {
  background: transparent;
  border-color: #fff;
}
.client {
  margin-top: 1.25rem;
  color: #cfdcef;
}
.client a {
  color: var(--aqua);
  font-weight: 650;
}
figure {
  margin: 0;
  justify-self: center;
  width: min(340px, 100%);
}
.ticket {
  position: relative;
  padding: 1.75rem 1.5rem 2.25rem;
  background: #fff;
  color: var(--ink);
  font:
    500 0.9rem/1.5 ui-monospace,
    'SFMono-Regular',
    Menlo,
    monospace;
  rotate: 2.5deg;
  --tooth: radial-gradient(circle at 50% 100%, #0000 7px, #000 7.5px) bottom / 18px 100%;
  -webkit-mask: var(--tooth);
  mask: var(--tooth);
}
.shop,
.doc {
  text-align: center;
}
.shop {
  font-weight: 700;
  color: var(--navy);
}
.pet {
  margin-block: 1rem 0.5rem;
  padding-top: 0.75rem;
  border-top: 1px dashed #9fb3c4;
}
.row {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  animation: print 0.35s ease-out backwards;
  animation-delay: calc(var(--i) * 0.4s + 0.3s);
}
.total {
  margin-block: 0.75rem 0.5rem;
  padding-top: 0.75rem;
  border-top: 1px dashed #9fb3c4;
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--navy);
}
.stamp {
  width: fit-content;
  margin: 1.25rem auto 0;
  padding: 0.3rem 0.8rem;
  border: 2px solid var(--teal);
  border-radius: 6px;
  color: var(--teal-ink);
  font-weight: 700;
  rotate: -6deg;
  animation: stamp 0.4s ease-out 3s backwards;
}
figcaption {
  margin-top: 1rem;
  text-align: center;
  font-size: 0.85rem;
  color: #b4c6e0;
}
@keyframes print {
  from {
    opacity: 0;
    translate: 0 -6px;
  }
}
@keyframes stamp {
  from {
    opacity: 0;
    scale: 1.6;
  }
}
@media (max-width: 860px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
