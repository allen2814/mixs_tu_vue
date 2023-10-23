import { defHttp } from '@/utils/http/axios';

export function list(params = {}) {
  return defHttp.get({ url: '/promotion/search/index', params });
}
