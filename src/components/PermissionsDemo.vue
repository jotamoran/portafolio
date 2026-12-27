<script setup>
import { computed, ref } from 'vue'
import { SUPERUSER, permissions, resolvePermissions, rolePermissions } from '../permissions.js'

defineProps({ t: { type: Object, required: true } })

const role = ref('almacen')
const direct = ref([])

const actions = permissions.filter((item) => item.parent)
const menus = permissions.filter((item) => !item.parent)
const granted = computed(() => resolvePermissions(role.value, direct.value))
const rows = computed(() => permissions.filter(({ key }) => granted.value.has(key)))
const visibleMenus = computed(() => menus.filter(({ key }) => granted.value.has(key)))
const visibleActions = (menu) => actions.filter((item) => item.parent === menu && granted.value.has(item.key))
const byRole = (key) => role.value === SUPERUSER || rolePermissions[role.value].includes(key)
</script>

<template>
  <section class="rounded-md bg-marca p-5 text-white md:p-10" aria-labelledby="permisos-titulo">
    <h4 id="permisos-titulo" class="text-2xl font-bold md:text-3xl">{{ t.title }}</h4>
    <p class="mt-3 max-w-[62ch]">{{ t.intro }}</p>

    <div class="mt-8 grid gap-8 md:grid-cols-[auto_1fr] md:gap-14">
      <fieldset>
        <legend class="mb-3 font-semibold">{{ t.roleLegend }}</legend>
        <div class="flex flex-wrap gap-2 md:flex-col">
          <label v-for="(name, key) in t.roles" :key="key" class="flex cursor-pointer items-center gap-3 rounded-sm border border-white/35 px-4 py-2.5 has-checked:border-acento has-checked:bg-acento has-checked:font-semibold has-checked:text-tinta has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-white">
            <input v-model="role" type="radio" name="rol" :value="key" class="size-4 accent-marca" />
            {{ name }}
          </label>
        </div>
      </fieldset>
      <fieldset>
        <legend class="mb-3 font-semibold">{{ t.directLegend }}</legend>
        <div class="grid gap-x-8 sm:grid-cols-2">
          <label v-for="item in actions" :key="item.key" class="flex items-start gap-3 py-2" :class="byRole(item.key) ? 'text-white/75' : 'cursor-pointer'">
            <input v-if="byRole(item.key)" type="checkbox" checked disabled class="mt-1 size-5" />
            <input v-else v-model="direct" type="checkbox" :value="item.key" class="mt-1 size-5 accent-acento" />
            <span>
              {{ t.perms[item.key] }}
              <span v-if="byRole(item.key)" class="block text-sm">{{ role === SUPERUSER ? t.all : t.byRole }}</span>
            </span>
          </label>
        </div>
      </fieldset>
    </div>

    <div class="mt-8 grid gap-3 text-tinta lg:grid-cols-3" aria-live="polite">
      <div class="bg-white p-5">
        <h5 class="text-lg font-bold">{{ t.db.title }}</h5>
        <p class="text-[0.95rem] text-gris">{{ t.db.text }}</p>
        <ul class="mt-4">
          <li v-for="{ key } in rows" :key="key" class="flex flex-wrap justify-between gap-x-3 border-t border-linea py-1.5 text-[0.95rem]">
            <code class="text-sm leading-6">{{ key }}</code>
            <span :class="{ 'bg-acento px-1.5 font-semibold': ['direct', 'parent'].includes(granted.get(key)) }">{{ t.db[granted.get(key)] }}</span>
          </li>
        </ul>
      </div>
      <div class="bg-white p-5">
        <h5 class="text-lg font-bold">{{ t.api.title }}</h5>
        <p class="text-[0.95rem] text-gris">{{ t.api.text }}</p>
        <ul class="mt-4">
          <li v-for="item in actions" :key="item.key" class="flex flex-wrap justify-between gap-x-3 border-t border-linea py-1.5 text-[0.95rem]">
            <code class="text-sm leading-6">{{ item.request }}</code>
            <span class="font-semibold" :class="granted.has(item.key) ? 'text-marca' : 'text-rechazo'">
              {{ granted.has(item.key) ? `200 ${t.api.ok}` : `403 ${t.api.no}` }}
            </span>
          </li>
        </ul>
      </div>
      <div class="bg-white p-5">
        <h5 class="text-lg font-bold">{{ t.ui.title }}</h5>
        <p class="text-[0.95rem] text-gris">{{ t.ui.text }}</p>
        <div class="mt-4 grid gap-3">
          <div v-for="menu in visibleMenus" :key="menu.key" class="border-t border-linea pt-3">
            <p class="font-semibold">{{ t.perms[menu.key] }}</p>
            <p class="mt-2 flex flex-wrap gap-2">
              <span v-for="action in visibleActions(menu.key)" :key="action.key" class="rounded-sm bg-marca px-3 py-1.5 text-[0.95rem] text-white">{{ t.perms[action.key] }}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
    <p class="mt-5 text-white/80">{{ t.note }}</p>
  </section>
</template>
