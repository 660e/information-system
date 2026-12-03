<script setup>
import { getDictList } from '@/api/sys/dict';

// const columns = [
//   { title: '字典类型', colKey: 'type', width: 200 },
//   { title: '排序', colKey: 'sort', width: 100 },
//   { title: '数据标签', colKey: 'label', width: 200 },
//   { title: '数据键值', colKey: 'value', width: 200 },
//   { title: '描述', colKey: 'description' },
//   { title: '更新时间', colKey: 'updateDate', width: 200 },
// ];
const data = ref([]);

onMounted(() => fetchDictList());

async function fetchDictList() {
  const { content, totalElements } = await getDictList();
  data.value = content;

  console.log(totalElements);
}
</script>

<template>
  <div class="h-300 bg-red-50">
    <!-- <t-table row-key="id" size="small" :columns="columns" :data="data" /> -->
  </div>
</template>
