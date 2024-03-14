import { defHttp } from '@/utils/http/axios';

export function listUser(params?: any) {
  return defHttp.get({
    url: '/user/user/index',
    params,
  });
}
