import { request } from '@/utils';

export function getPubKey() {
  return request.get('/auth/pubkey');
}

export function login(data) {
  return request.post('/auth/login', { data });
}
