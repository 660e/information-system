<script setup>
import { reactiveOmit } from '@vueuse/core';

defineOptions({ name: 'QTable', inheritAttrs: false });

const attrs = useAttrs();
const omittedAttrs = reactiveOmit(attrs, ['class', 'style']);

const { request } = defineProps({
  request: { type: Function, default: () => {} },
});

const isLoading = ref(false);
const tableData = ref([]);
const pagination = reactive({ current: 1, pageSize: 20, total: 0 });

onMounted(() => {
  fetchTableData();
});

async function fetchTableData() {
  if (request) {
    isLoading.value = true;
    try {
      const { content, totalElements } = await request({ page: pagination.current, size: pagination.pageSize });
      tableData.value = content;
      pagination.total = totalElements;
    } finally {
      isLoading.value = false;
    }
  }
}
</script>

<template>
  <div class="q-table flex" :class="attrs.class" :style="attrs.style">
    <slot name="prepend"></slot>

    <div class="flex-1 p-3">
      <t-table class="h-full" height="100%" row-key="id" size="small" :data="tableData" :loading="isLoading" bordered hover v-bind="omittedAttrs" />
    </div>

    <slot name="append"></slot>
  </div>
</template>
