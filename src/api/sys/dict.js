import { request } from '@/utils';

export function getDictList(params) {
  return request.get('/api/sys/dict/list', { params });
}
