<script setup>
import { whatsapp } from '../data/site.js'
import { guides } from '../data/guides.js'

defineProps({ page: { type: Object, required: true } })
</script>

<template>
  <div class="head">
    <div class="wrap narrow">
      <nav class="crumbs" aria-label="Ruta de navegación">
        <a href="/">Inicio</a> <span aria-hidden="true">›</span> {{ page.name }}
      </nav>
      <h1>{{ page.h1 }}</h1>
      <p class="intro">{{ page.intro }}</p>
      <a
        class="btn"
        :href="whatsapp(`Hola, quiero una demo de VetApp: ${page.name}.`)"
        target="_blank"
        rel="noopener"
      >
        Pedir demo por WhatsApp
      </a>
    </div>
  </div>
  <div class="wrap narrow body">
    <section v-for="section in page.sections" :key="section.h">
      <h2>{{ section.h }}</h2>
      <p v-if="section.p">{{ section.p }}</p>
      <div v-if="section.table" class="scroll" tabindex="0" role="region" :aria-label="section.h">
        <table>
          <thead>
            <tr>
              <th v-for="h in section.table.head" :key="h" scope="col">{{ h }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in section.table.rows" :key="row[0]">
              <th scope="row">{{ row[0] }}</th>
              <td v-for="(cell, i) in row.slice(1)" :key="i">{{ cell }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul v-if="section.list">
        <li v-for="item in section.list" :key="item">{{ item }}</li>
      </ul>
      <figure v-if="section.img">
        <a :href="section.img.src" target="_blank" rel="noopener">
          <img
            :src="section.img.src"
            :width="section.img.w"
            :height="section.img.h"
            :alt="section.img.alt"
            loading="lazy"
          />
        </a>
        <figcaption>{{ section.img.caption }} Toca para ampliar.</figcaption>
      </figure>
    </section>

    <aside>
      <h2>Cuánto cuesta</h2>
      <p>{{ page.plan }}</p>
      <a v-if="page.path !== '/precios/'" href="/precios/">Comparar todos los planes</a>
      <a v-else href="/#planes">Ver los planes y contratar</a>
    </aside>

    <section>
      <h2>Preguntas frecuentes</h2>
      <template v-for="faq in page.faqs" :key="faq.q">
        <h3>{{ faq.q }}</h3>
        <p>{{ faq.a }}</p>
      </template>
    </section>

    <nav aria-label="Otras funciones">
      <a
        v-for="guide in guides.filter((g) => g.path !== page.path)"
        :key="guide.path"
        :href="guide.path"
      >
        {{ guide.name }}
      </a>
    </nav>
  </div>
</template>

<style scoped>
.narrow {
  max-width: 780px;
}
.head {
  background: var(--navy);
  color: #cfdcef;
  padding-block: clamp(3rem, 7vw, 5rem);
}
h1 {
  color: #fff;
  font-size: clamp(2.1rem, 5vw, 3.2rem);
  font-weight: 850;
}
.intro {
  margin-block: 1.25rem 2rem;
  font-size: 1.2rem;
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
.body {
  padding-block: 3rem 4rem;
}
section,
aside {
  margin-bottom: 2.75rem;
}
h2 {
  font-size: 1.6rem;
  margin-bottom: 0.75rem;
}
h3 {
  margin: 1.5rem 0 0.4rem;
  font-size: 1.1rem;
}
ul {
  list-style: disc;
  padding-left: 1.25rem;
}
li {
  margin-bottom: 0.35rem;
}
figure {
  margin: 1.25rem 0 0;
}
img {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow: 0 12px 30px #0029601a;
}
figcaption {
  margin-top: 0.6rem;
  font-size: 0.9rem;
  color: var(--soft);
}
.crumbs {
  margin-bottom: 1rem;
  font-size: 0.9rem;
}
.crumbs a {
  color: #fff;
}
.scroll {
  overflow-x: auto;
}
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}
th,
td {
  white-space: nowrap;
  padding: 0.6rem 0.7rem;
  border-bottom: 1px solid var(--line);
  text-align: left;
}
aside {
  padding: 1.75rem;
  border-radius: var(--radius);
  background: var(--mist);
}
aside p {
  margin-bottom: 0.75rem;
}
nav:not(.crumbs) {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--line);
  font-weight: 600;
}
</style>
