<script setup>
const props = defineProps({
  item: { type: Object, required: true },
  labels: { type: Object, required: true }
})

const fields = ['problem', 'solution', 'result', 'role', 'stack'].filter((field) => props.item[field])
</script>

<template>
  <dl class="grid gap-5">
    <div v-for="field in fields" :key="field" class="grid gap-x-8 sm:grid-cols-[8.5rem_1fr]">
      <dt class="font-semibold">{{ labels[field] }}</dt>
      <dd class="max-w-[62ch]">{{ item[field] }}</dd>
    </div>
  </dl>
</template>
