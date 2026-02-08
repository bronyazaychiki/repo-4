import { createRouter, createWebHistory } from "vue-router";
import i18n from "../language/i18n";

const routes = [
  {
    path: "/",
    name: "game",
    component: () => import("../components/pages/SudokuPage.vue"),
    meta: { title: "app.title" },
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/",
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.afterEach((to) => {
  const titleKey = to.meta.title as string;
  if (titleKey) {
    document.title = i18n.global.t(titleKey);
  }
});

export default router;
