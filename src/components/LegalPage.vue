<script setup>
import { updated } from '../data/legal.js'

defineProps({ page: { type: Object, required: true } })
</script>

<template>
  <article class="wrap">
    <h1>{{ page.title }}</h1>
    <p class="date">Última actualización: {{ updated }}</p>
    <p class="intro">{{ page.intro }}</p>
    <section v-for="section in page.sections" :key="section.h">
      <h2>{{ section.h }}</h2>
      <p v-for="text in section.p" :key="text">{{ text }}</p>
      <ul v-if="section.ul">
        <li v-for="text in section.ul" :key="text">{{ text }}</li>
      </ul>
    </section>
  </article>
</template>

<style scoped>
article {
  max-width: 760px;
  padding-block: clamp(3rem, 7vw, 5rem);
}
h1 {
  font-size: clamp(2.1rem, 5vw, 3rem);
  font-weight: 850;
}
h2 {
  margin: 2.5rem 0 0.75rem;
  font-size: 1.35rem;
}
.date {
  margin-top: 0.75rem;
  color: var(--soft);
  font-size: 0.95rem;
}
.intro {
  margin-top: 1.5rem;
}
section p {
  margin-bottom: 0.75rem;
}
ul {
  list-style: disc;
  padding-left: 1.25rem;
  margin-bottom: 0.75rem;
}
li {
  margin-bottom: 0.35rem;
}
</style>
