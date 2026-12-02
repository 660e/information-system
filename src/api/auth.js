import { request } from '@/utils';

export function getPubKey() {
  return request.get('/auth/pubkey');
}
