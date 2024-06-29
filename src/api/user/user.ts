import { defHttp } from '@/utils/http/axios';

export function listUser(params?: any) {
  return defHttp.get({
    url: '/user/user/index',
    params,
  });
}
export function updateUser(id: number, params: any) {
  return defHttp.put({
    url: '/user/user/update/' + id,
    params,
  });
}
export function saveUser(params: any) {
  return defHttp.post({
    url: '/user/user/save',
    params,
  });
}
