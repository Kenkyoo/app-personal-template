<script setup lang="ts">
import Profile from "./profile/Profile.vue";
import About from "./profile/About.vue";
import Projects from "./projects/Projects.vue";
import Testimonials from "./testimonials/Testimonials.vue"
import Skills from "./skills/Skills.vue"
import Works from "./works/Works.vue"
import Education from "./education/Education.vue"
import Articles from "./articles/Articles.vue"
import Subscribe from "./subscribe/Subscribe.vue"
</script>

<template>
  <main id="content">
    <div class="w-full max-w-2xl mx-auto pt-10 px-4 sm:px-6 lg:px-8">
      <Profile />
      <About />
      <Projects />
      <Testimonials />
      <Skills />
      <Works />
      <Education />
      <Articles />
      <Subscribe />
    </div>
  </main>
</template>

<style scoped></style>
