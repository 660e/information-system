import { createRouter, createWebHistory } from 'vue-router';

import { APP } from '@/config';
import { getLocalItem } from '@/utils';

import { initializeRouter } from './dynamic';
import staticRoutes from './static';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [...staticRoutes],
  scrollBehavior: () => ({ top: 0, left: 0 }),
});

router.beforeEach(async (to) => {
  document.title = APP.NAME + (to.meta.title ? ` - ${to.meta.title}` : '');

  const token = getLocalItem('token');

  if (to.name !== 'Login' && !token) {
    return { name: 'Login' };
  }
  await initializeRouter();
});

export default router;
