<script setup>
import { computed } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import WorkdaySection from './components/WorkdaySection.vue'
import SunatSection from './components/SunatSection.vue'
import ControlSection from './components/ControlSection.vue'
import PlansSection from './components/PlansSection.vue'
import FaqSection from './components/FaqSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import ConsentBanner from './components/ConsentBanner.vue'
import LegalPage from './components/LegalPage.vue'
import GuidePage from './components/GuidePage.vue'
import { guides } from './data/guides.js'
import { legalPages } from './data/legal.js'
import { resources } from './data/resources.js'

const props = defineProps({ path: { type: String, default: '/' } })

const current = computed(() => `${props.path.replace(/(index\.html)?\/*$/, '')}/`)
const legal = computed(() => legalPages.find((p) => p.path === current.value))
const guide = computed(() => [...guides, ...resources].find((p) => p.path === current.value))
</script>

<template>
  <SiteHeader />
  <main id="contenido">
    <LegalPage v-if="legal" :page="legal" />
    <GuidePage v-else-if="guide" :page="guide" />
    <template v-else>
      <HeroSection />
      <WorkdaySection />
      <SunatSection />
      <ControlSection />
      <PlansSection />
      <FaqSection />
    </template>
  </main>
  <SiteFooter />
  <ConsentBanner />
</template>
