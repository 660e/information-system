import { getMenuTree } from '@/api/system/menu';
import { useAppStore } from '@/stores';
import { is } from '@/utils';

const views = import.meta.glob('@/views/**/index.vue', { eager: true });

function standardizeRoutes(routes = []) {
  console.log(views);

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
        case '0':
          route.redirect = '/';
          // route.children = standardizeRoutes(route.children);
          route.children = [];
          route.meta.expanded = false;
          break;
        case '1':
          route.name = '';
          route.component = '';
          route.meta.frameSrc = '';
          route.meta.frameBlank = false;
          break;
      }

      return route;
    });
}

// function standardizeRoutes(routes = [], parentName = '') {
//     } else if (route.meta && route.children?.length) {
//       return {
//         path: route.path,
//         name: route.name,
//         redirect: '/',
//         meta: {
//           title: route.meta.title,
//           icon: route.meta.icon,
//           expanded: false,
//           hidden: route.hidden,
//         },
//         children: standardizeRoutes(route.children, route.name),
//       };
//     } else {
//       const item = route.path === '/' ? route.children[0] : route;
//       const view = views[`/src/views/${item.component}.vue`];

//       return {
//         path: item.path,
//         name: `${parentName}${item.name}`,
//         component: view ? markRaw(view.default) : () => import('@/views/404.vue'),
//         meta: {
//           title: item.meta.title,
//           icon: item.meta.icon,
//           hidden: item.hidden,
//         },
//       };
//     }
//   });
// }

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
