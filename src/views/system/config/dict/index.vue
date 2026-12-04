<script setup>
import { getDictList } from '@/api/sys/dict';

const columns = [
  { title: '字典类型', colKey: 'type', minWidth: 200, ellipsis: true },
  { title: '排序', colKey: 'sort', width: 100 },
  { title: '数据标签', colKey: 'label', width: 200 },
  { title: '数据键值', colKey: 'value', width: 200 },
  { title: '描述', colKey: 'description', minWidth: 200, ellipsis: true },
  { title: '更新时间', colKey: 'updateDate', width: 200 },
];

const isLoading = ref(false);
const data = ref([]);
const pagination = reactive({ current: 1, pageSize: 20, total: 0 });

onMounted(() => fetchDictList());

async function fetchDictList() {
  isLoading.value = true;
  try {
    const { content, totalElements } = await getDictList({ page: pagination.current, size: pagination.pageSize });
    data.value = content;
    pagination.total = totalElements;
  } finally {
    isLoading.value = false;
  }
}
</script>

<template>
  <div class="flex h-full flex-col gap-3 p-3">
    <div class="flex-1 overflow-auto">
      <t-table class="h-full" height="100%" row-key="id" size="small" :columns="columns" :data="data" :loading="isLoading" bordered hover />
    </div>
    <div>
      <t-pagination v-model:current="pagination.current" v-model:page-size="pagination.pageSize" :total="pagination.total" />
    </div>
  </div>
</template>
