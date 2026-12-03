<script setup>
import { getPubKey, login } from '@/api';
import Version from '@/layouts/components/Version.vue';
import { useAppStore } from '@/stores';
import { setPublicKey, encrypt, setLocalItem } from '@/utils';

const appStore = useAppStore();
const router = useRouter();

const submitting = ref(false);
const formData = reactive({
  username: 'admin',
  password: 'Mj#64466446',
});

onMounted(() => {
  appStore.reset();
});

async function onSubmit() {
  submitting.value = true;
  try {
    const { content } = await getPubKey();
    setPublicKey(content);

    const { data } = await login({ ...formData, password: encrypt(formData.password) });
    setLocalItem('token', data.token);

    router.push('/');
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <div class="relative flex h-screen items-center justify-center">
    <t-card body-class-name="p-6!" shadow>
      <t-form class="w-80" label-width="0" :data="formData" :disabled="submitting" @submit="onSubmit">
        <t-form-item name="username">
          <t-input v-model="formData.username" placeholder="用户名" size="large">
            <template #prefix-icon>
              <t-icon name="desktop" />
            </template>
          </t-input>
        </t-form-item>
        <t-form-item name="password">
          <t-input v-model="formData.password" placeholder="密码" size="large" type="password">
            <template #prefix-icon>
              <t-icon name="lock-on" />
            </template>
          </t-input>
        </t-form-item>
        <t-form-item>
          <t-button size="large" type="submit" :loading="submitting" block>登录</t-button>
        </t-form-item>
      </t-form>
    </t-card>

    <Version class="absolute right-4 bottom-4" />
  </div>
</template>
