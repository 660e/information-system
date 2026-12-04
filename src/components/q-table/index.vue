<script setup>
import { reactiveOmit } from '@vueuse/core';

defineOptions({ name: 'QTable', inheritAttrs: false });

const attrs = useAttrs();
const omittedAttrs = reactiveOmit(attrs, ['class', 'style']);
</script>

<template>
  <div class="q-table flex" :class="attrs.class" :style="attrs.style">
    <slot name="prepend"></slot>

    <div class="flex-1 p-3">
      <t-table class="h-full" height="100%" row-key="id" size="small" bordered hover v-bind="omittedAttrs" />
    </div>

    <slot name="append"></slot>
  </div>
</template>
