import { getMenuTree } from '@/api/system/menu';
import { useAppStore } from '@/stores';

const views = import.meta.glob('@/views/**/index.vue', { eager: true });

function standardizeRoutes(routes = []) {
  console.log(views);
  console.log(routes);

  return routes
    .filter((route) => {
      return route;
    })
    .map((route) => {
      return {
        path: '',
        name: '',
        component: '',
        // redirect: '',
        meta: {
          title: route.name,
          icon: '',
          hidden: false,
          frameSrc: '',
          frameBlank: false,
        },
        children: [],
      };
    });
}

// function standardizeRoutes(routes = [], parentName = '') {
//   return routes.map((route) => {
//     if (route.meta?.link) {
//       return {
//         path: '/404',
//         name: '404',
//         component: () => import('@/views/404.vue'),
//         meta: {
//           title: route.meta.title,
//           icon: route.meta.icon,
//           hidden: route.hidden,
//           frameSrc: route.meta.link,
//           frameBlank: true,
//         },
//       };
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
    console.log(standardizeRoutes(content));
    // appStore.setRoutes(standardizeRoutes(content));
    // appStore.routes.forEach((route) => router.addRoute('LayoutAdmin', route));

    appStore.setRoutes([1, 2, 3]);
  } catch {
    appStore.reset();
  }
}
