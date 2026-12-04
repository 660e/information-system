<script setup lang="jsx">
import { reactiveOmit } from '@vueuse/core';

import loadingSvg from '@/assets/loading.svg?raw';
import { is } from '@/utils';

import TopContent from './TopContent.vue';

defineOptions({ name: 'QTable', inheritAttrs: false });

const attrs = useAttrs();
const omittedAttrs = reactiveOmit(attrs, ['class', 'style']);
const loadingProps = { indicator: () => <div innerHTML={loadingSvg}></div> };

const { autoFetch, paginationProps, request } = defineProps({
  autoFetch: { type: Boolean, default: true },
  paginationProps: {
    type: [Boolean, Object],
    default: () => {
      return { currentKey: 'page', pageSizeKey: 'size', totalKey: 'totalElements' };
    },
  },
  request: { type: Function, default: () => {} },
});

const isLoading = ref(false);
const tableData = ref([]);
const pagination = reactive({ current: 1, pageSize: 20, total: 0 });

onMounted(() => {
  if (autoFetch) {
    fetchTableData();
  }
});

async function fetchTableData() {
  if (request) {
    const params = {};
    if (is.object(paginationProps)) {
      params[paginationProps.currentKey] = pagination.current;
      params[paginationProps.pageSizeKey] = pagination.pageSize;
    }

    isLoading.value = true;
    try {
      const { content, [paginationProps.totalKey]: total } = await request(params);
      tableData.value = content;
      pagination.total = total;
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
      <TopContent />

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

      <div class="border-component-stroke border-l-4 pl-3">
        <t-pagination
          v-model:current="pagination.current"
          v-model:page-size="pagination.pageSize"
          :total="pagination.total"
          @change="fetchTableData"
          show-jumper
          v-bind="paginationProps"
        />
      </div>
    </div>

    <slot name="append"></slot>
  </div>
</template>

<style scoped>
.t-table :deep(.t-table__header) > tr > th {
  background-color: var(--td-gray-color-1);
}
</style>
