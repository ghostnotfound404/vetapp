import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import { initAnalytics } from './analytics.js'
import './assets/base.css'
import { cleanAnchors } from './clean-anchors.js'

const root = document.getElementById('app')
// En el build la página ya viene renderizada y solo se hidrata.
const factory = root.firstElementChild ? createSSRApp : createApp
factory(App, { path: window.location.pathname }).mount(root)
cleanAnchors()
initAnalytics()
