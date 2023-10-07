import { defHttp } from '@/utils/http/axios';

export function index(params = {}) {
  return defHttp.get({ url: '/finance/index', params });
}
