import { defHttp } from '@/utils/http/axios';

export function index(type: string) {
  return defHttp.get({
    url: '/dashboard/analysis/index/' + type,
  });
}
export function daily() {
  return defHttp.get({
    url: '/dashboard/analysis/echart/launches',
  });
}
export function order() {
  return defHttp.get({
    url: '/dashboard/analysis/echart/order',
  });
}
export function table(params: any) {
  return defHttp.get({
    url: '/dashboard/analysis/table',
    params,
  });
}
export function pie() {
  return defHttp.get({
    url: '/dashboard/analysis/echart/pie',
  });
}
