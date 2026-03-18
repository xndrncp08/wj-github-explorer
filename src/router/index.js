/**
 * @file router/index.js
 * @description defines client side routes for the applicaiton
 */

import { createRouter, createWebHistory } from "vue-router";

import SearchPage from "../pages/SearchPage/SearchPage.vue";
import RepoDetailPage from "../pages/RepoDetailPage/RepoDetailPage.vue";
import FavoritesPage from "../pages/FavoritesPage/FavoritesPage.vue";

const routes = [
  {
    path: "/",
    component: SearchPage,
    meta: { title: "Search Repositories" },
  },

  /**
   * Dynamic route - :owner and :name are extracted from the URL and available
   * via useRoute().params inside the component
   */
  {
    path: "/repo/:owner/:name",
    component: RepoDetailPage,
    meta: { title: "Repository Details" },
  },
  {
    path: "/favorites",
    component: FavoritesPage,
    meta: { title: "Favorite Repositories" },
  },
]

const router = createRouter({
    history: createWebHistory(), //uses browser history API, no # in URLs
    routes,
})

export default router