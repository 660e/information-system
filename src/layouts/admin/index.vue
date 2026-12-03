<script setup>
import Header from './components/Header.vue';
</script>

<template>
  <div class="flex h-screen flex-col overflow-hidden">
    <Header />
    <div></div>
    <div class="flex flex-1">
      <RouterView />
    </div>
  </div>
</template>
