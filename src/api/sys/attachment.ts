import { defHttp } from '@/utils/http/axios';

export function list(params: any) {
  return defHttp.get({ url: '/system/attachment/index', params });
}
