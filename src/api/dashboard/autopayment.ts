import { defHttp } from '@/utils/http/axios';

//控制台-自动扣费数据
export function autoPayment(params = {}) {
  return defHttp.get({ url: '/dashboard/calendar/day', params });
}

//控制台-自动扣费数据-详情
export function autoPaymentDetail(params = {}) {
  return defHttp.get({ url: '/dashboard/calendar/day/detail', params });
}
