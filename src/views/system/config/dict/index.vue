<script setup>
const columns = [
  { colKey: 'name', title: '字典名称' },
  { colKey: 'type', title: '字典类型' },
  { colKey: 'description', title: '描述' },
];

const data = [
  { name: '示例字典1', type: '类型1', description: '描述1' },
  { name: '示例字典2', type: '类型2', description: '描述2' },
];
</script>

<template>
  <div>
    <t-table row-key="name" size="small" :columns="columns" :data="data" />
  </div>
</template>
