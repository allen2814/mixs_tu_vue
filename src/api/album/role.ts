import { defHttp } from '@/utils/http/axios';

export function roleList(params = {}) {
  return defHttp.get({ url: '/album/role/index', params });
}
export function roleSave(params: any) {
  return defHttp.post({ url: '/album/role/save', params });
}
export function roleDelete(id: number) {
  return defHttp.delete({ url: '/album/role/delete/' + id });
}
export function roleUpdate(id: number, params: any) {
  return defHttp.put({ url: '/album/role/update/' + id, params });
}
