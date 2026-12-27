import '@fontsource-variable/archivo/wdth.css'
import './style.css'
import { createPage } from './createPage.js'

const lang = window.location.pathname.startsWith('/en') ? 'en' : 'es'
document.documentElement.lang = lang
createPage(lang).mount('#app')
