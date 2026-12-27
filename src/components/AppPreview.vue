<script setup>
defineProps({ t: { type: Object, required: true } })
</script>

<template>
  <figure>
    <div role="img" :aria-label="t.alt" class="flex justify-center gap-3 text-[0.8125rem] leading-snug">
      <div class="telefono">
        <div class="pantalla">
          <p class="bg-marca px-4 pt-7 pb-4 text-base font-bold text-white">{{ t.list.title }}</p>
          <div class="grid gap-2 p-3">
            <div v-for="([name, status], index) in t.list.rows" :key="name" class="rounded-sm bg-white p-3">
              <p class="font-bold">{{ name }}</p>
              <p class="text-gris">{{ status }}</p>
              <p class="mt-2 flex gap-1">
                <span v-for="step in 3" :key="step" class="h-1 flex-1" :class="step <= index + 1 ? 'bg-acento' : 'bg-linea'"></span>
              </p>
            </div>
          </div>
          <p class="m-3 mt-auto rounded-sm bg-acento py-3 text-center font-bold">{{ t.list.action }}</p>
        </div>
      </div>
      <div class="telefono mt-10">
        <div class="pantalla">
          <p class="bg-marca px-4 pt-7 pb-4 text-base font-bold text-white">{{ t.delivery.title }}</p>
          <svg viewBox="0 0 120 84" class="w-full bg-tinta" aria-hidden="true">
            <path d="M36 28V16h12M72 16h12v12M84 56v12H72M48 68H36V56" fill="none" stroke="#ff8a6b" stroke-width="3" />
            <path d="M44 24h12v12H44zM64 24h12v12H64zM44 46h12v12H44z" fill="none" stroke="#fff" stroke-width="3" />
            <path d="M64 45h4v4h-4zM72 45h5v4h-5zM68 50h5v4h-5zM64 55h4v4h-4zM73 55h4v4h-4z" fill="#fff" />
          </svg>
          <p class="px-4 pt-3 font-bold">{{ t.delivery.code }}</p>
          <ul class="grid gap-2 px-4 pt-2">
            <li v-for="check in t.delivery.checks" :key="check" class="flex items-center gap-2">
              <svg viewBox="0 0 16 16" class="size-4 flex-none bg-marca" aria-hidden="true"><path d="m4 8 3 3 5-6" fill="none" stroke="#fff" stroke-width="2" /></svg>
              {{ check }}
            </li>
          </ul>
          <p class="m-3 mt-auto rounded-sm bg-acento py-3 text-center font-bold">{{ t.delivery.action }}</p>
        </div>
      </div>
    </div>
    <figcaption class="mt-4 text-center text-[0.95rem] text-gris">{{ t.note }}</figcaption>
  </figure>
</template>

<style scoped>
.telefono { flex: 0 1 11.75rem; min-width: 0; min-height: 24.5rem; display: flex; padding: .45rem; border-radius: 1.9rem; background: var(--color-tinta); }
.pantalla { display: flex; flex-direction: column; flex: 1; min-width: 0; overflow: hidden; border-radius: 1.5rem; background: var(--color-fondo); }
</style>
