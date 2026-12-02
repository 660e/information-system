import { getMenuTree } from '@/api/system/menu';
import { useAppStore } from '@/stores';
import { is } from '@/utils';

const views = import.meta.glob('@/views/**/index.vue', { eager: true });

function standardizeRoutes(routes = []) {
  return routes
    .filter(({ href }) => {
      return is.string(href) && href !== '/' && href.startsWith('/');
    })
    .map(({ href, isShow, menuType, name }) => {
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
          // route.children = standardizeRoutes(route.children);
          route.children = [];
          route.meta.expanded = false;
          break;
        }

        case '1': {
          const view = views[`/src/views${href}/index.vue`];

          route.name = '';
          route.component = view ? view.default : () => import('@/views/404.vue');
          // component: view ? markRaw(view.default) : () => import('@/views/404.vue'),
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
    console.log(content);
    console.log(standardizeRoutes(content));
    // appStore.setRoutes(standardizeRoutes(content));
    // appStore.routes.forEach((route) => router.addRoute('LayoutAdmin', route));

    appStore.setRoutes([1, 2, 3]);
  } catch {
    console.error('Failed to initialize router');
    appStore.reset();
  }
}
