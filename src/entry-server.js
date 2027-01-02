import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'

export * from './data/site.js'
export { legalPages } from './data/legal.js'
export { guides } from './data/guides.js'
export const render = (path = '/') => renderToString(createSSRApp(App, { path }))
export { resources } from './data/resources.js'
