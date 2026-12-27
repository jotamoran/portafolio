<script setup>
import CaseFacts from './CaseFacts.vue'
import AppPreview from './AppPreview.vue'
import PermissionsDemo from './PermissionsDemo.vue'

defineProps({ t: { type: Object, required: true } })
</script>

<template>
  <article class="mt-14">
    <h3 class="text-3xl md:text-4xl">{{ t.hub.title }}</h3>
    <p class="mt-4 max-w-[60ch] text-lg md:text-xl">{{ t.hub.summary }}</p>
    <CaseFacts class="mt-8" :item="t.hub" :labels="t.labels" />

    <h4 class="mt-12 text-2xl font-bold">{{ t.hub.modulesTitle }}</h4>
    <dl class="mt-5 grid gap-x-14 gap-y-6 md:grid-cols-2">
      <div v-for="item in t.hub.modules" :key="item.title" class="border-t border-linea pt-4">
        <dt class="font-semibold">{{ item.title }}</dt>
        <dd class="mt-1 max-w-[56ch] text-gris">{{ item.text }}</dd>
      </div>
    </dl>

    <PermissionsDemo class="mt-14" :t="t.permissions" />

    <div class="mt-12 grid gap-8 md:grid-cols-3">
      <div v-for="detail in t.permissions.details" :key="detail.title">
        <h4 class="font-semibold">{{ detail.title }}</h4>
        <p class="mt-2 text-gris">{{ detail.text }}</p>
      </div>
    </div>

    <div class="mt-16 grid items-center gap-12 lg:grid-cols-[1fr_25rem] lg:gap-16">
      <div>
        <h4 class="text-2xl font-bold">{{ t.mobile.title }}</h4>
        <p class="mt-3 max-w-[56ch]">{{ t.mobile.text }}</p>
        <ul class="mt-6 grid gap-3">
          <li v-for="item in t.mobile.items" :key="item" class="border-l-4 border-acento pl-4">{{ item }}</li>
        </ul>
        <p class="mt-6 text-gris">{{ t.mobile.stack }}</p>
      </div>
      <AppPreview :t="t.mobile.preview" />
    </div>
  </article>
</template>
