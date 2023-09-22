import { defHttp } from '@/utils/http/axios';

export function userList(params = {}) {
  return defHttp.get({ url: '/user/index', params });
}
