import { defHttp } from '@/utils/http/axios';

export function ruleList(params: any) {
  return defHttp.get({ url: '/order/recharge/rule/index', params });
}
export function ruleUpdate(id: number, params: any) {
  return defHttp.put({ url: '/order/recharge/rule/update/' + id, params });
}
export function ruleDelete(id: number) {
  return defHttp.delete({ url: '/order/recharge/rule/delete', params: { id: id } });
}
export function ruleCreate(params: any) {
  return defHttp.post({ url: '/order/recharge/rule/save', params });
}
