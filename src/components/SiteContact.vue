<script setup>
import { links } from '../content/links.js'

defineProps({ t: { type: Object, required: true } })
</script>

<template>
  <footer id="contacto" class="bg-marca py-20 text-white md:py-24">
    <div class="ancho">
      <h2 class="text-4xl md:text-5xl">{{ t.contact.title }}</h2>
      <p class="mt-4 max-w-[56ch] text-lg">{{ t.contact.text }}</p>
      <div class="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
        <a :href="`mailto:${links.email}`" class="rounded-sm bg-acento px-5 py-3 font-semibold text-tinta hover:bg-white">{{ t.contact.email }}</a>
        <a :href="links.linkedin" class="enlace py-2">LinkedIn</a>
        <a :href="links.github" class="enlace py-2">GitHub</a>
        <a :href="links.cv" download class="enlace py-2">{{ t.hero.cv }}</a>
      </div>
      <p class="mt-6 text-white/80">{{ links.email }}</p>
    </div>
  </footer>
</template>
