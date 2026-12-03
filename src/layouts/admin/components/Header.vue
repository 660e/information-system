<script setup>
import { APP } from '@/config';
</script>

<template>
  <header class="border-brand-disabled flex h-14 items-center border-b px-3">
    <div class="text-2xl leading-none">{{ APP.NAME }}</div>
    <div class="flex-1"></div>
  </header>
</template>
