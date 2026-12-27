<script setup>
defineProps({
  steps: { type: Array, required: true },
  label: { type: String, required: true }
})
</script>

<template>
  <ol :aria-label="label" class="mt-8 flex flex-col gap-1 sm:flex-row">
    <li v-for="(step, index) in steps" :key="step" class="paso flex min-w-0 flex-1 items-center py-3 pr-5 pl-4 text-[0.95rem] leading-snug" :class="index === steps.length - 1 ? 'bg-acento font-semibold' : 'bg-white'">
      {{ step }}
    </li>
  </ol>
</template>

<style scoped>
@media (min-width: 40rem) {
  .paso { clip-path: polygon(0 0, calc(100% - .8rem) 0, 100% 50%, calc(100% - .8rem) 100%, 0 100%, .8rem 50%); padding-left: 1.6rem; }
  .paso:first-child { clip-path: polygon(0 0, calc(100% - .8rem) 0, 100% 50%, calc(100% - .8rem) 100%, 0 100%); padding-left: 1rem; }
}
</style>
