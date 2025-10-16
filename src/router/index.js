import { createWebHistory, createRouter } from "vue-router";
import profile from "../components/profile.vue";

const routes = [
  {
    path: "/",
    name: "profile",
    component: profile,
  },
];
const router = createRouter({
  history: createWebHistory(),
  routes,
  linkActiveClass: "active",
});
export default router;
