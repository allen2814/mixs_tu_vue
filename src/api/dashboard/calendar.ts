import { defHttp } from '@/utils/http/axios';

export function calendarData(params = {}) {
  return defHttp.get({ url: '/dashboard/calendar/info', params });
}
