export default [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/login/index.vue'),
    meta: {
      title: '登录',
    },
  },
];
