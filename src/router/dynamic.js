import { getMenuTree } from '@/api/system/menu';
import { useAppStore } from '@/stores';
import { is } from '@/utils';

import router from '.';

const views = import.meta.glob('@/views/**/index.vue', { eager: true });

function standardizeRoutes(routes = []) {
  return routes
    .filter(({ href }) => {
      return is.string(href) && href !== '/' && href.startsWith('/');
    })
    .map(({ children, href, isShow, menuType, name }) => {
      const route = {
        path: href,
        meta: {
          title: name,
          icon: '',
          hidden: isShow === '0',
        },
      };

      switch (menuType) {
        case '0': {
          route.redirect = '/';
          route.children = children ? standardizeRoutes(children) : [];
          route.meta.expanded = false;
          break;
        }

        case '1': {
          const view = views[`/src/views${href}/index.vue`];

          route.name = '';
          route.component = view ? markRaw(view.default) : () => import('@/views/404.vue');
          route.meta.frameSrc = '';
          route.meta.frameBlank = false;
          break;
        }
      }

      return route;
    });
}

export async function initializeRouter() {
  const appStore = useAppStore();

  try {
    const { content } = await getMenuTree();
    appStore.setRoutes(standardizeRoutes(content));
    appStore.routes.forEach((route) => router.addRoute('AdminLayout', route));
  } catch {
    console.error('Failed to initialize router');
    appStore.reset();
  }
}
