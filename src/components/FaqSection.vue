<script setup>
import { faqs } from '../data/site.js'
</script>

<template>
  <section id="preguntas" class="section">
    <div class="wrap narrow">
      <h2>Preguntas frecuentes</h2>
      <details v-for="(faq, i) in faqs" :key="faq.q" :open="i === 0">
        <summary>
          <h3>{{ faq.q }}</h3>
        </summary>
        <p>{{ faq.a }}</p>
      </details>
    </div>
  </section>
</template>

<style scoped>
.narrow {
  max-width: 780px;
}
h2 {
  margin-bottom: 2rem;
}
details {
  border-bottom: 1px solid var(--line);
}
summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding-block: 1.25rem;
  cursor: pointer;
  list-style: none;
}
summary::-webkit-details-marker {
  display: none;
}
summary::after {
  content: '+';
  font-size: 1.6rem;
  color: var(--teal-ink);
}
details[open] summary::after {
  content: '–';
}
summary h3 {
  font-size: 1.1rem;
}
details p {
  padding-bottom: 1.5rem;
  color: var(--soft);
}
</style>
