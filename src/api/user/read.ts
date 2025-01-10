import { defHttp } from '@/utils/http/axios';

export function sumList(params = {}) {
  return defHttp.get({ url: '/user/read/sum', params });
}
