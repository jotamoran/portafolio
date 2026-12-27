<script setup>
import { links } from '../content/links.js'

defineProps({ t: { type: Object, required: true } })
</script>

<template>
  <header class="bg-marca text-white">
    <div class="ancho flex items-start justify-between gap-x-6 py-5">
      <nav :aria-label="t.navLabel" class="flex flex-wrap gap-x-5 gap-y-1 md:gap-x-6">
        <a v-for="item in t.nav" :key="item.href" :href="item.href" class="py-1.5 underline-offset-4 hover:underline">{{ item.text }}</a>
      </nav>
      <a :href="t.otherLang.href" :hreflang="t.otherLang.lang" :lang="t.otherLang.lang" class="py-1.5 underline underline-offset-4">{{ t.otherLang.text }}</a>
    </div>
    <div class="ancho grid items-end gap-10 pt-12 pb-16 md:grid-cols-[1fr_auto] md:gap-16 md:pt-20 md:pb-24">
      <div>
        <h1 class="text-[clamp(2.5rem,7.2vw,5.25rem)] leading-[1.02] tracking-[-0.02em]">{{ t.hero.name }}</h1>
        <p class="mt-6 text-xl font-semibold text-acento md:text-2xl">{{ t.hero.role }}</p>
        <p class="mt-4 max-w-[56ch] text-lg md:text-xl">{{ t.hero.text }}</p>
        <p class="mt-4 text-white/80">{{ t.hero.place }}</p>
        <div class="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a :href="links.cv" download class="rounded-sm bg-acento px-5 py-3 font-semibold text-tinta hover:bg-white">{{ t.hero.cv }}</a>
          <a :href="links.linkedin" class="enlace py-2">LinkedIn</a>
          <a :href="links.github" class="enlace py-2">GitHub</a>
          <a :href="`mailto:${links.email}`" class="enlace py-2">{{ links.email }}</a>
        </div>
      </div>
      <img src="/jose-moran.webp" :alt="t.hero.photoAlt" width="200" height="200" class="order-first size-32 rounded-full md:order-none md:size-50" />
    </div>
  </header>
</template>
