import axios from 'axios';
import { NotifyPlugin } from 'tdesign-vue-next';

import { is } from '@/utils';

class Request {
  #instance;
  #setupInterceptors() {
    this.#instance.interceptors.request.use(
      (config) => {
        const { requestInterceptors } = config;
        if (requestInterceptors) {
          return requestInterceptors(config);
        }
        // config.headers.Authorization = `Bearer ${localStorage.getItem('token')}`;
        return config;
      },
      (error) => {
        return Promise.reject(error);
      },
    );

    this.#instance.interceptors.response.use(
      (response) => {
        const { responseInterceptors } = response.config;
        if (responseInterceptors) {
          return responseInterceptors(response);
        } else if (is.boolean(response.data?.success)) {
          if (response.data.success) {
            return response.data;
          } else {
            NotifyPlugin.error({ title: response.data.code || 0, content: response.data.message || '-' });
          }
        } else {
          return response;
        }
      },
      (error) => {
        switch (error.response.status) {
          case 401:
            console.log('401');
            break;
          default:
            console.log(error.response.status);
        }
        return Promise.reject(error);
      },
    );
  }

  constructor(config) {
    this.#instance = axios.create(config);
    this.#setupInterceptors();
  }

  post(url, config, options) {
    return this.#instance({ method: 'post', url, ...config, ...options });
  }

  get(url, config, options) {
    return this.#instance({ method: 'get', url, ...config, ...options });
  }

  put(url, config, options) {
    return this.#instance({ method: 'put', url, ...config, ...options });
  }

  delete(url, config, options) {
    return this.#instance({ method: 'delete', url, ...config, ...options });
  }
}

export const request = new Request({
  baseURL: import.meta.env.VITE_BASE_URL,
  timeout: 10000,
});
