import { defHttp } from '@/utils/http/axios';

export function index(type: string) {
  return defHttp.get({
    url: '/dashboard/analysis/index/' + type,
  });
}
export function daily() {
  return defHttp.get({
    url: '/dashboard/analysis/daily',
  });
}
