import { defHttp } from '@/utils/http/axios';

export function listProps(params = {}) {
  return defHttp.get({
    url: '/order/prop/list',
    params,
  });
}
