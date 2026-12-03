<script setup>
import Aside from './components/Aside.vue';
import Header from './components/Header.vue';
import Nav from './components/Nav.vue';
</script>

<template>
  <div class="flex h-screen flex-col overflow-hidden">
    <Header />
    <Nav />
    <div class="flex flex-1">
      <Aside />
      <RouterView />
    </div>
  </div>
</template>
