<script setup>
import { getDictList } from '@/api/sys/dict';

const tableColumns = [
  { title: '字典类型', colKey: 'type', minWidth: 200, ellipsis: true },
  { title: '排序', colKey: 'sort', width: 100 },
  { title: '数据标签', colKey: 'label', width: 200 },
  { title: '数据键值', colKey: 'value', width: 200 },
  { title: '描述', colKey: 'description', minWidth: 200, ellipsis: true },
  { title: '更新时间', colKey: 'updateDate', width: 200 },
];
</script>

<template>
  <q-table class="h-full" :columns="tableColumns" :request="getDictList">
    <template #prepend>prepend</template>
    <template #append>append</template>
  </q-table>
  <!-- <div class="flex h-full flex-col gap-3 p-3">
    <div class="flex-1 overflow-auto">
      <t-table class="h-full"        />
    </div>
    <t-pagination
      v-model:current="pagination.current"
      v-model:page-size="pagination.pageSize"
      :total="pagination.total"
      @change="fetchTableData"
      show-jumper
    />
  </div> -->
</template>
