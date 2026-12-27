<script setup>
defineProps({ t: { type: Object, required: true } })
</script>

<template>
  <section class="ancho pt-20 md:pt-28">
    <h2 class="text-3xl md:text-4xl">{{ t.title }}</h2>
    <div class="mt-8 grid gap-10 md:grid-cols-2 md:gap-14">
      <article v-for="item in t.items" :key="item.title">
        <h3 class="text-xl">{{ item.title }}</h3>
        <p class="mt-2 max-w-[56ch]">{{ item.text }}</p>
        <p class="mt-2 text-gris">{{ item.stack }}</p>
        <a v-if="item.link" :href="item.link.href" class="enlace mt-3 inline-block py-1 font-semibold">{{ item.link.text }}</a>
      </article>
    </div>
  </section>
</template>
