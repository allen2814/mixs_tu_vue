import { defHttp } from '@/utils/http/axios';

export function list(params = {}) {
  return defHttp.get({ url: '/user/agreement/index', params });
}

export function appleList(params = {}) {
  return defHttp.get({ url: '/user/agreement/apple/index', params });
}
