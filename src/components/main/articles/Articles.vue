<script setup lang="ts">
const articles = [
  {
    year: "2024",
    title: "The complete guide to OKRs",
    desc: "How to make objectives and key results work for your company.",
    link: "#",
  },
  {
    year: "2024",
    title: "Enhancement in Customer Engagement",
    desc: "With the aim of optimizing customer interactions and boosting brand loyalty, the team at Preline leveraged Mailchimp's powerful tools and expertise to deliver exceptional results.",
    link: "#",
  },
  {
    year: "2023",
    title: "How Google Assistant now helps you record stories for kids",
    desc: "Google is constantly updating its consumer AI, Google Assistant, with new features.",
    link: "#",
  },
];
</script>

<template>
  <div class="my-10 sm:my-14">
    <h2 class="mb-5 font-medium text-gray-800 dark:text-neutral-200">
      Articles
    </h2>

    <ul class="space-y-10">
      <li v-for="(a, i) in articles" :key="i">
        <p class="mb-2 text-sm text-gray-500 dark:text-neutral-500">
          {{ a.year }}
        </p>
        <h5 class="font-medium text-sm text-gray-800 dark:text-neutral-200">
          {{ a.title }}
        </h5>
        <p class="mt-1 text-sm text-gray-500 dark:text-neutral-500">
          {{ a.desc }}
        </p>
        <p class="mt-1">
          <a
            class="text-sm text-gray-500 underline hover:text-gray-800 hover:decoration-2 focus:outline-hidden focus:decoration-2 dark:text-neutral-500 dark:hover:text-neutral-400"
            :href="a.link"
          >
            Continue reading
          </a>
        </p>
      </li>
    </ul>
  </div>
</template>

<style scoped></style>
