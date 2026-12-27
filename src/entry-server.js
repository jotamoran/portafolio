import { renderToString } from 'vue/server-renderer'
import { contents, createPage } from './createPage.js'

export { contents }
export const render = (lang) => renderToString(createPage(lang))
