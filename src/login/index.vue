<script setup>
const formData = reactive({
  username: '',
});
</script>

<template>
  <div class="flex h-screen items-center justify-center">
    <t-card body-class-name="p-4!" shadow>
      <t-form class="w-80" label-width="0">
        <t-form-item>
          <t-input v-model="formData.username" placeholder="用户名" />
        </t-form-item>
      </t-form>
    </t-card>
  </div>
</template>
