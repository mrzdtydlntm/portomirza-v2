import { createRouter, createWebHistory } from "vue-router";
import routesData from "../data/routes.json";

const VIEW_MAP = {
  index: () => import("../views/index"),
};

const routes = routesData.appRoutes.map((entry) => ({
  path: entry.path,
  name: entry.name,
  component: VIEW_MAP[entry.view],
}));

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
