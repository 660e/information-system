import { getMenuTree } from '@/api/system/menu';
import { useAppStore } from '@/stores';

export async function initializeRouter() {
  const appStore = useAppStore();

  try {
    const { content } = await getMenuTree();
    console.log(content);

    appStore.setRoutes([1, 2, 3]);
  } catch {
    appStore.reset();
  }
}
