<script setup>
import { reactiveOmit } from '@vueuse/core';

defineOptions({ name: 'QTable', inheritAttrs: false });

const attrs = useAttrs();
const omittedAttrs = reactiveOmit(attrs, ['class', 'style']);
</script>

<template>
  <div class="q-table" :class="attrs.class" :style="attrs.style">
    <pre>{{ attrs }}</pre>
    <pre>{{ omittedAttrs }}</pre>
  </div>
</template>
