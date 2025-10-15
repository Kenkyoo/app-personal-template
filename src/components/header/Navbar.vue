<script setup lang="ts">
import Logo from "./Logo.vue";
import ToggleButton from "./ToggleButton.vue";
</script>

<template>
  <nav
    class="mt-4 relative max-w-2xl w-full bg-white border border-gray-200 rounded-[24px] mx-2 flex flex-wrap md:flex-nowrap items-center justify-between p-1 ps-4 md:py-0 sm:mx-auto dark:bg-neutral-900 dark:border-neutral-700"
  >
    <Logo />
    <div class="flex items-center gap-1 md:order-4 md:ms-4">
      <ToggleButton />
    </div>
    <div
      id="hs-navbar-header-floating"
      class="hidden hs-collapse overflow-hidden transition-all duration-300 basis-full grow md:block"
      aria-labelledby="hs-navbar-header-floating-collapse"
    >
      <div
        class="flex flex-col md:flex-row md:items-center md:justify-end gap-2 md:gap-3 mt-3 md:mt-0 py-2 md:py-0 md:ps-7"
      >
        <router-link
          :to="{ path: '/', hash: '#about' }"
          class="py-0.5 md:py-3 px-4 md:px-1 border-s-2 md:border-s-0 md:border-b-2 border-transparent text-gray-500 hover:text-gray-800 focus:outline-hidden dark:text-neutral-400 dark:hover:text-neutral-200 cursor-pointer"
        >
          About </router-link
        ><router-link
          :to="{ path: '/', hash: '#works' }"
          class="py-0.5 md:py-3 px-4 md:px-1 border-s-2 md:border-s-0 md:border-b-2 border-transparent text-gray-500 hover:text-gray-800 focus:outline-hidden dark:text-neutral-400 dark:hover:text-neutral-200 cursor-pointer"
        >
          Works
        </router-link>

        <router-link
          :to="{ path: '/', hash: '#skills' }"
          class="py-0.5 md:py-3 px-4 md:px-1 border-s-2 md:border-s-0 md:border-b-2 border-transparent text-gray-500 hover:text-gray-800 focus:outline-hidden dark:text-neutral-400 dark:hover:text-neutral-200 cursor-pointer"
        >
          Skills
        </router-link>
        <router-link
          :to="{ path: '/', hash: '#projects' }"
          class="py-0.5 md:py-3 px-4 md:px-1 border-s-2 md:border-s-0 md:border-b-2 border-transparent text-gray-500 hover:text-gray-800 focus:outline-hidden dark:text-neutral-400 dark:hover:text-neutral-200 cursor-pointer"
        >
          Projects
        </router-link>
      </div>
    </div>
  </nav>
</template>

<style scoped></style>
