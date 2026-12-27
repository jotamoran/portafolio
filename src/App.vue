<script setup>
import SiteHero from './components/SiteHero.vue'
import HubProject from './components/HubProject.vue'
import ProjectCase from './components/ProjectCase.vue'
import MoreProjects from './components/MoreProjects.vue'
import ExperienceList from './components/ExperienceList.vue'
import PersonalProjects from './components/PersonalProjects.vue'
import TechList from './components/TechList.vue'
import SiteContact from './components/SiteContact.vue'

const props = defineProps({ t: { type: Object, required: true } })

// Los proyectos con resumen corto van plegados
const featured = props.t.cases.filter((item) => !item.short)
const others = props.t.cases.filter((item) => item.short)
</script>

<template>
  <a href="#contenido" class="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-white focus:p-3">{{ t.skip }}</a>
  <SiteHero :t="t" />
  <main id="contenido">
    <section id="proyectos" class="ancho pt-20 md:pt-28">
      <h2 class="text-4xl md:text-5xl">{{ t.projects.title }}</h2>
      <p class="mt-4 max-w-[62ch] text-gris">{{ t.projects.intro }}</p>
      <HubProject :t="t" />
      <ProjectCase v-for="item in featured" :key="item.title" :item="item" :labels="t.labels" />
      <MoreProjects :title="t.moreTitle" :items="others" :labels="t.labels" />
    </section>
    <ExperienceList :t="t.experience" />
    <PersonalProjects :t="t.personal" />
    <TechList :t="t.tech" />
  </main>
  <SiteContact :t="t" />
</template>
