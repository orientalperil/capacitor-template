import { createRouter, createWebHistory } from '@ionic/vue-router';
import type { RouteRecordRaw } from 'vue-router';

import HomePage from '../views/HomePage.vue';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/home',
  },
  {
    path: '/home',
    name: 'Home',
    component: HomePage,
  },
  {
    path: '/demo',
    name: 'Demo',
    component: () => import('../views/DemoPage.vue'),
  },
  {
    path: '/demo/buttons',
    name: 'DemoButtons',
    component: () => import('../views/demo/ButtonsPage.vue'),
  },
  {
    path: '/demo/forms',
    name: 'DemoForms',
    component: () => import('../views/demo/FormsPage.vue'),
  },
  {
    path: '/demo/lists',
    name: 'DemoLists',
    component: () => import('../views/demo/ListsPage.vue'),
  },
  {
    path: '/demo/overlays',
    name: 'DemoOverlays',
    component: () => import('../views/demo/OverlaysPage.vue'),
  },
  {
    path: '/demo/navigation',
    name: 'DemoNavigation',
    component: () => import('../views/demo/NavigationPage.vue'),
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
