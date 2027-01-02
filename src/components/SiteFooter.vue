<script setup>
import { gaId } from '../analytics.js'
import { guides } from '../data/guides.js'
import { resources } from '../data/resources.js'
import { appUrl, contactEmail, phone, telLink, whatsapp } from '../data/site.js'

// Enlace a tu Libro de Reclamaciones virtual; sin él no se muestra.
const claimsUrl = import.meta.env.VITE_LIBRO_URL
const openConsent = () => window.dispatchEvent(new Event('vetapp:analitica'))
</script>

<template>
  <footer>
    <div class="cta">
      <div class="wrap">
        <h2>Pide una demo de VetApp</h2>
        <p>Cuéntanos cómo atiendes y te mostramos el sistema.</p>
        <div class="actions">
          <a class="btn" :href="whatsapp()" target="_blank" rel="noopener">Escribir por WhatsApp</a>
          <a class="call" :href="telLink">o llama al {{ phone }}</a>
        </div>
      </div>
    </div>
    <div class="wrap base">
      <div class="brand">
        <img src="/logo.webp" alt="VetApp" width="569" height="244" loading="lazy" />
        <p>Sistema de gestión veterinaria para clínicas y spas de mascotas en Perú.</p>
      </div>
      <nav aria-labelledby="pie-funciones">
        <h2 id="pie-funciones">Funciones</h2>
        <ul>
          <li v-for="guide in guides" :key="guide.path">
            <a :href="guide.path">{{ guide.name }}</a>
          </li>
        </ul>
      </nav>
      <nav aria-labelledby="pie-recursos">
        <h2 id="pie-recursos">Recursos</h2>
        <ul>
          <li v-for="page in resources" :key="page.path">
            <a :href="page.path">{{ page.name }}</a>
          </li>
        </ul>
      </nav>
      <nav aria-labelledby="pie-legal">
        <h2 id="pie-legal">Legal</h2>
        <ul>
          <li><a href="/terminos/">Términos y condiciones</a></li>
          <li><a href="/privacidad/">Política de privacidad</a></li>
          <li v-if="gaId">
            <button type="button" @click="openConsent">Preferencias de cookies</button>
          </li>
          <li v-if="claimsUrl">
            <a :href="claimsUrl" target="_blank" rel="noopener">Libro de Reclamaciones</a>
          </li>
        </ul>
      </nav>
      <div>
        <h2>Contacto</h2>
        <ul>
          <li><a :href="whatsapp()" target="_blank" rel="noopener">WhatsApp</a></li>
          <li>
            <a :href="telLink" translate="no">{{ phone }}</a>
          </li>
          <li>
            <a :href="`mailto:${contactEmail}`" translate="no">{{ contactEmail }}</a>
          </li>
          <li><a :href="appUrl">Iniciar sesión</a></li>
        </ul>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.cta {
  background: var(--navy);
  color: #cfdcef;
  padding-block: clamp(3.5rem, 8vw, 6rem);
  text-align: center;
}
.cta h2 {
  color: #fff;
  margin-bottom: 0.75rem;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 1.25rem;
  margin-top: 2rem;
}
.btn {
  background: var(--aqua);
  border-color: var(--aqua);
  color: var(--navy);
}
.btn:hover {
  background: #fff;
  border-color: #fff;
}
.call {
  color: #fff;
  padding-block: 0.75rem;
}
.base {
  display: grid;
  grid-template-columns: 1.6fr repeat(4, 1fr);
  align-items: start;
  gap: 2rem 2.5rem;
  padding-block: 3.5rem;
  color: var(--soft);
  font-size: 0.95rem;
}
.base img {
  display: block;
  width: 150px;
  margin-bottom: 0.75rem;
}
.brand p {
  max-width: 30ch;
}
.base h2 {
  margin-bottom: 0.5rem;
  font-size: 1rem;
  font-weight: 750;
  letter-spacing: 0;
}
.base button {
  padding: 0.4rem 0;
  border: 0;
  background: none;
  color: var(--soft);
  font: inherit;
  cursor: pointer;
}
.base button:hover {
  color: var(--teal-ink);
  text-decoration: underline;
}
.base a {
  display: inline-block;
  padding-block: 0.4rem;
  color: var(--soft);
  text-decoration: none;
  overflow-wrap: anywhere;
}
.base a:hover {
  color: var(--teal-ink);
  text-decoration: underline;
}
@media (max-width: 860px) {
  .base {
    grid-template-columns: 1fr 1fr;
  }
  .brand {
    grid-column: 1 / -1;
  }
}
@media (max-width: 480px) {
  .base {
    grid-template-columns: 1fr;
  }
}
</style>
