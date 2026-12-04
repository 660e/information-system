<script setup>
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue';

import Version from '@/layouts/components/Version.vue';

import Aside from './components/Aside.vue';
import Breadcrumb from './components/Breadcrumb.vue';
import Header from './components/Header.vue';
import Nav from './components/Nav.vue';
</script>

<template>
  <div class="flex h-screen flex-col overflow-hidden">
    <Header />
    <Nav />
    <div class="flex flex-1 overflow-auto">
      <Aside />
      <div class="flex flex-1 flex-col overflow-auto">
        <div class="border-component-stroke flex h-10 shrink-0 items-center justify-between border-b px-3">
          <Breadcrumb />
          <Version />
        </div>
        <OverlayScrollbarsComponent class="flex-1" :options="{ scrollbars: { autoHide: 'leave' } }" defer>
          <RouterView />
        </OverlayScrollbarsComponent>
      </div>
    </div>
  </div>
</template>
