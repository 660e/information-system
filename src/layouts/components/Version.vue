<script setup>
import PKG from '@/../package.json';

const mode = import.meta.env.MODE;
</script>

<template>
  <div class="text-font-gray-3 font-mono text-xs leading-none">{{ PKG.version }} {{ mode }}</div>
</template>
