import { defHttp } from '@/utils/http/axios';

export function echarts() {
  return defHttp.get({ url: '/dashboard/month/echarts' });
}
export function list(params: any) {
  return defHttp.get({ url: '/dashboard/month/table', params });
}
export function total() {
  return defHttp.get({ url: '/dashboard/month/total' });
}
export function pie() {
  return defHttp.get({ url: '/dashboard/month/pie' });
}
