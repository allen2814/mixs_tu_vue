import { defHttp } from '@/utils/http/axios';

export function echarts() {
  return defHttp.get({ url: '/dashboard/month/echarts' });
}
