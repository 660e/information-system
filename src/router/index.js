import { createRouter, createWebHistory } from 'vue-router';

import { APP } from '@/config';

import staticRoutes from './static';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [...staticRoutes],
  scrollBehavior: () => ({ top: 0, left: 0 }),
});

router.beforeEach(async (to) => {
  document.title = APP.NAME + (to.meta.title ? ` - ${to.meta.title}` : '');
});

export default router;
