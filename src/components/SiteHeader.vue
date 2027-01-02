<script setup>
import { ref } from 'vue'
import { guides } from '../data/guides.js'
import { appUrl, whatsapp } from '../data/site.js'

const menu = ref(false) // menú de móvil
const features = ref(false) // desplegable de funciones

const close = () => {
  menu.value = false
  features.value = false
}
const closeOnLeave = (event) => {
  if (!event.currentTarget.contains(event.relatedTarget)) features.value = false
}
</script>

<template>
  <a class="skip" href="#contenido">Saltar al contenido</a>
  <header @keydown.esc="close">
    <div class="wrap bar">
      <a href="/" class="brand">
        <img
          src="/logo.webp"
          alt="VetApp, sistema de gestión veterinaria"
          width="569"
          height="244"
        />
      </a>

      <nav id="menu" aria-label="Principal" :class="{ open: menu }">
        <div class="features" @focusout="closeOnLeave">
          <button
            type="button"
            :aria-expanded="features"
            aria-controls="submenu"
            @click="features = !features"
          >
            Funciones <span aria-hidden="true">▾</span>
          </button>
          <ul id="submenu" :class="{ open: features }">
            <li><a href="/#funciones" @click="close">Un día en tu veterinaria</a></li>
            <li v-for="guide in guides" :key="guide.path">
              <a :href="guide.path">{{ guide.name }}</a>
            </li>
          </ul>
        </div>
        <a href="/#sunat" @click="close">SUNAT</a>
        <a href="/precios/">Precios</a>
        <a href="/como-elegir-software-veterinario/">Guía</a>
        <a href="/#preguntas" @click="close">Preguntas</a>
        <a class="login-mobile" :href="appUrl">Iniciar sesión</a>
      </nav>

      <div class="actions">
        <a class="btn btn-ghost login" :href="appUrl">Iniciar sesión</a>
        <a class="btn" :href="whatsapp()" target="_blank" rel="noopener">Pedir demo</a>
        <button
          type="button"
          class="toggle"
          aria-controls="menu"
          :aria-expanded="menu"
          :aria-label="menu ? 'Cerrar menú' : 'Abrir menú'"
          @click="menu = !menu"
        >
          <span aria-hidden="true">{{ menu ? '✕' : '☰' }}</span>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: #fff;
  border-bottom: 1px solid var(--line);
}
.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 72px;
}
.brand img {
  display: block;
  width: 128px;
}
nav {
  display: flex;
  align-items: center;
  gap: 2rem;
}
nav a,
.features button {
  color: var(--navy);
  font: inherit;
  font-weight: 550;
  text-decoration: none;
}
nav a:hover,
.features button:hover {
  color: var(--teal-ink);
}
.features {
  position: relative;
}
.features button {
  padding: 0.5rem 0;
  border: 0;
  background: none;
  cursor: pointer;
}
.features ul {
  display: none;
  position: absolute;
  top: calc(100% + 0.5rem);
  left: -1rem;
  min-width: 250px;
  padding: 0.5rem;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow: 0 12px 30px #00296026;
}
.features ul.open {
  display: block;
}
.features ul a {
  display: block;
  padding: 0.55rem 0.75rem;
  border-radius: 8px;
}
.features ul a:hover {
  background: var(--mist);
}
.actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.btn {
  white-space: nowrap;
}
.toggle,
.login-mobile {
  display: none;
}
.skip {
  position: absolute;
  left: 1rem;
  top: -100px;
  z-index: 20;
  padding: 0.6rem 1rem;
  border-radius: 8px;
  background: var(--navy);
  color: #fff;
}
.skip:focus {
  top: 0.75rem;
}

@media (max-width: 1060px) {
  nav {
    display: none;
    position: absolute;
    inset: 100% 0 auto;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    max-height: calc(100dvh - 72px);
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 0.5rem 1.25rem 1.25rem;
    background: #fff;
    border-bottom: 1px solid var(--line);
    box-shadow: 0 12px 30px #00296026;
  }
  nav.open {
    display: flex;
  }
  nav > a {
    padding-block: 0.75rem;
    border-top: 1px solid var(--line);
  }
  .features button {
    display: none;
  }
  .features ul {
    display: block;
    position: static;
    padding: 0;
    border: 0;
    box-shadow: none;
  }
  .features ul a {
    padding: 0.65rem 0;
  }
  .toggle {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border: 2px solid var(--line);
    border-radius: 12px;
    background: #fff;
    color: var(--navy);
    font-size: 1.25rem;
    cursor: pointer;
  }
}
@media (max-width: 520px) {
  .bar {
    gap: 0.5rem;
  }
  .brand img {
    width: 104px;
  }
  .login {
    display: none;
  }
  nav > .login-mobile {
    display: block;
  }
  .btn {
    padding-inline: 0.9rem;
    font-size: 0.9rem;
  }
}
</style>
