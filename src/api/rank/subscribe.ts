import { defHttp } from '@/utils/http/axios';

export function getList(params: any) {
  return defHttp.get({
    url: '/rank/subscription/rank',
    params,
  });
}
