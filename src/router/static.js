export default [
  {
    path: '/',
    name: 'AdminLayout',
    component: () => import('@/layouts/admin/index.vue'),
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/login/index.vue'),
    meta: {
      title: '登录',
    },
  },
];
