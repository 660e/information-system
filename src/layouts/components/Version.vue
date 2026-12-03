<script setup>
import PKG from '@/../package.json';

const mode = import.meta.env.MODE;
</script>

<template>
  <div class="font-mono text-xs leading-none">{{ PKG.version }} {{ mode }}</div>
</template>
