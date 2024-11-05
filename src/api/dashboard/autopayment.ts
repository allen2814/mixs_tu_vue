import { defHttp } from '@/utils/http/axios';

export function autoPayment(params = {}) {
  return defHttp.get({ url: '/dashboard/calendar/day', params });
}
