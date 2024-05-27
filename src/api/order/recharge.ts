import { defHttp } from '@/utils/http/axios';

export function rechargeList(params: any) {
  return defHttp.get({
    url: '/order/recharge/index',
    params,
  });
}
