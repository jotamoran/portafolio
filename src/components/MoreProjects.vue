<script setup>
import CaseFacts from './CaseFacts.vue'
import FlowSteps from './FlowSteps.vue'

defineProps({
  title: { type: String, required: true },
  items: { type: Array, required: true },
  labels: { type: Object, required: true }
})
</script>

<template>
  <div class="mt-20 md:mt-28">
    <h3 class="text-2xl md:text-3xl">{{ title }}</h3>
    <div class="mt-8 border-b border-linea">
      <details v-for="item in items" :key="item.title" class="group border-t border-linea">
        <summary class="flex cursor-pointer list-none items-center gap-6 py-5 hover:text-marca [&::-webkit-details-marker]:hidden">
          <span class="grid flex-1 gap-x-12 gap-y-1 md:grid-cols-[19rem_1fr] md:items-baseline">
            <span class="text-lg font-bold">{{ item.title }}</span>
            <span class="text-gris">{{ item.short }}</span>
          </span>
          <svg viewBox="0 0 20 20" class="size-5 flex-none transition-transform group-open:rotate-45" aria-hidden="true"><path d="M10 3v14M3 10h14" stroke="currentColor" stroke-width="2.5" /></svg>
        </summary>
        <div class="pt-3 pb-10 lg:pl-[22rem]">
          <CaseFacts :item="item" :labels="labels" />
          <FlowSteps v-if="item.flow" :steps="item.flow" :label="labels.flow" />
        </div>
      </details>
    </div>
  </div>
</template>
