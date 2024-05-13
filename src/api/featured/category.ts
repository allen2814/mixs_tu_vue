import { defHttp } from '@/utils/http/axios';

export function listCategory(params: any) {
  return defHttp.get({ url: '/featured/category/index', params });
}
