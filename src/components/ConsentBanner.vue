<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { gaId, getConsent, setConsent } from '../analytics.js'

const open = ref(false)
const show = () => (open.value = true)

// Se decide en el navegador: el HTML prerenderizado nunca trae el aviso.
onMounted(() => {
  open.value = Boolean(gaId) && !getConsent()
  window.addEventListener('vetapp:analitica', show)
})
onUnmounted(() => window.removeEventListener('vetapp:analitica', show))

const choose = (value) => {
  setConsent(value)
  open.value = false
}
</script>

<template>
  <aside v-if="open" aria-label="Aviso de cookies">
    <p>
      ¿Nos dejas usar cookies de Google Analytics para saber qué páginas se visitan? La web funciona
      igual si dices que no. <a href="/privacidad/">Política de privacidad</a>
    </p>
    <div>
      <button type="button" class="btn btn-ghost" @click="choose('no')">Rechazar</button>
      <button type="button" class="btn btn-ghost" @click="choose('si')">Aceptar</button>
    </div>
  </aside>
</template>

<style scoped>
aside {
  position: fixed;
  z-index: 30;
  inset: auto 1rem 1rem;
  max-width: 560px;
  margin-inline: auto;
  padding: 1.25rem;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow: 0 12px 40px #00296040;
}
p {
  margin-bottom: 1rem;
  font-size: 0.95rem;
}
p a {
  text-decoration: underline;
}
div {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
}
button {
  cursor: pointer;
}
</style>
