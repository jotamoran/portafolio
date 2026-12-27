import { createSSRApp } from 'vue'
import App from './App.vue'
import es from './content/es.js'
import en from './content/en.js'

export const contents = { es, en }

export const createPage = (lang) => createSSRApp(App, { t: contents[lang] })
