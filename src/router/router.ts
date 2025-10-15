// src/router/router.ts

import { createRouter, createWebHistory } from "vue-router";
import Works from "../components/main/works/Works.vue";
import About from "../components/main/profile/About.vue";
import Skills from "../components/main/skills/Skills.vue";
import Projects from "../components/main/projects/Projects.vue";
const routes = [
  {
    path: "/works",
    name: "Works",
    component: Works, // O el componente que contenga tu sección '#works'
  },
  {
    path: "/about",
    name: "About",
    component: About, // O el componente que contenga tu sección '#works'
  },
  {
    path: "/skills",
    name: "Skills",
    component: Skills, // O el componente que contenga tu sección '#works'
  },
  {
    path: "/projects",
    name: "Projects",
    component: Projects, // O el componente que contenga tu sección '#works'
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    // Si la ruta tiene un hash (ej: #works),
    // desplázate suavemente al elemento con ese ID.
    if (to.hash) {
      return { el: to.hash, behavior: "smooth" };
    }
    // Opcional: si no hay hash, desplázate a la parte superior de la página
    return { top: 0 };
  },
});

export default router;
