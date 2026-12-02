import { request } from '@/utils';

export function getMenuTree() {
  return request.get('/api/system/menu/tree');
}
