import { APP } from '@/config';

export function setLocalItem(key, value) {
  return localStorage.setItem(`${APP.ID}_${key}`, value);
}

export function getLocalItem(key) {
  return localStorage.getItem(`${APP.ID}_${key}`);
}

export function removeLocalItem(key) {
  return localStorage.removeItem(`${APP.ID}_${key}`);
}

export function setSessionItem(key, value) {
  return sessionStorage.setItem(`${APP.ID}_${key}`, value);
}

export function getSessionItem(key) {
  return sessionStorage.getItem(`${APP.ID}_${key}`);
}

export function removeSessionItem(key) {
  return sessionStorage.removeItem(`${APP.ID}_${key}`);
}
