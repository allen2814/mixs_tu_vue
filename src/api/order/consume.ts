import { defHttp } from '@/utils/http/axios';

export function reward(params: any) {
  return defHttp.get({
    url: '/order/consume/reward',
    params,
  });
}
