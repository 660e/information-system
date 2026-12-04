<script setup lang="jsx">
import { reactiveOmit } from '@vueuse/core';

import loadingSvg from '@/assets/loading.svg?raw';

defineOptions({ name: 'QTable', inheritAttrs: false });

const attrs = useAttrs();
const omittedAttrs = reactiveOmit(attrs, ['class', 'style']);
const loadingProps = { indicator: () => <div innerHTML={loadingSvg}></div> };

const { autoFetch, request } = defineProps({
  autoFetch: { type: Boolean, default: true },
  request: { type: Function, default: () => {} },
});

const isLoading = ref(false);
const tableData = ref([]);
const pagination = reactive({ current: 1, pageSize: 30, total: 0 });

onMounted(() => {
  if (autoFetch) {
    fetchTableData();
  }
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
  <div class="q-table flex h-full" :class="attrs.class" :style="attrs.style">
    <slot name="prepend"></slot>

    <div class="flex flex-1 flex-col gap-3 p-3">
      <div class="flex-1 overflow-auto">
        <t-table
          class="h-full"
          height="100%"
          row-key="id"
          size="small"
          :data="tableData"
          :loading="isLoading"
          :loading-props="loadingProps"
          bordered
          hover
          v-bind="omittedAttrs"
        >
          <template #cellEmptyContent>
            <span>-</span>
          </template>
        </t-table>
      </div>
      <t-pagination
        v-model:current="pagination.current"
        v-model:page-size="pagination.pageSize"
        :total="pagination.total"
        @change="fetchTableData"
        show-jumper
      />
    </div>

    <slot name="append"></slot>
  </div>
</template>
