<script setup>
defineProps({ t: { type: Object, required: true } })
</script>

<template>
  <section id="tecnologias" class="ancho py-20 md:py-28">
    <h2 class="text-3xl md:text-4xl">{{ t.title }}</h2>
    <dl class="mt-8 grid gap-8">
      <div v-for="group in t.groups" :key="group.title" class="grid gap-x-12 gap-y-1 md:grid-cols-[17rem_1fr]">
        <dt class="font-semibold">{{ group.title }}</dt>
        <dd class="max-w-[60ch]" :class="{ 'text-xl font-semibold leading-snug md:text-2xl': group.main }">{{ group.items }}</dd>
      </div>
    </dl>
  </section>
</template>
