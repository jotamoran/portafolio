<script setup>
defineProps({ t: { type: Object, required: true } })
</script>

<template>
  <section id="experiencia" class="mt-24 bg-white py-20 md:mt-32 md:py-28">
    <div class="ancho">
      <h2 class="text-4xl md:text-5xl">{{ t.title }}</h2>
      <ol class="mt-12 grid gap-10">
        <li v-for="item in t.items" :key="item.when" class="grid gap-x-12 gap-y-1 md:grid-cols-[17rem_1fr]">
          <p class="text-lg font-semibold tabular-nums">{{ item.when }}</p>
          <div>
            <h3 class="text-xl">{{ item.where }}</h3>
            <p class="mt-1 font-semibold">{{ item.what }}</p>
            <p class="mt-2 max-w-[62ch] text-gris">{{ item.text }}</p>
          </div>
        </li>
      </ol>
      <p class="mt-12 border-t border-linea pt-6">{{ t.study }}</p>
    </div>
  </section>
</template>
