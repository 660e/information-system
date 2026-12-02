import { defineStore } from 'pinia';

import { APP } from '@/config';
import { removeLocalItem } from '@/utils';

export const useAppStore = defineStore('app', () => {
  function reset() {
    Object.keys(sessionStorage).forEach((key) => {
      if (key.startsWith(`${APP.ID}_`)) {
        sessionStorage.removeItem(key);
      }
    });
    removeLocalItem('token');
    console.info('App has been reset...');
  }

  return { reset };
});
