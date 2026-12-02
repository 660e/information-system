import { JSEncrypt } from 'jsencrypt';

const crypt = new JSEncrypt();

export function setPublicKey(key) {
  crypt.setPublicKey(key);
}

export function decrypt(data) {
  return crypt.decrypt(data);
}

export function encrypt(data) {
  return crypt.encrypt(data);
}
