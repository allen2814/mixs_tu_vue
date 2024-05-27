import { defHttp } from '@/utils/http/axios';

export function ruleList(params: any) {
  return defHttp.get({ url: '/order/recharge/rule/index', params });
}
