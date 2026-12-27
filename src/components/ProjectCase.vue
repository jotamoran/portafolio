<script setup>
import CaseFacts from './CaseFacts.vue'
import FlowSteps from './FlowSteps.vue'

defineProps({
  item: { type: Object, required: true },
  labels: { type: Object, required: true }
})
</script>

<template>
  <article class="mt-14 border-t border-linea pt-10 md:mt-20 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
    <h3 class="mb-6 text-2xl md:text-3xl">{{ item.title }}</h3>
    <div>
      <CaseFacts :item="item" :labels="labels" />
      <FlowSteps v-if="item.flow" :steps="item.flow" :label="labels.flow" />
    </div>
  </article>
</template>
