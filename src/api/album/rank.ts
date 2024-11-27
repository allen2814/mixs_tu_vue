import { defHttp } from '@/utils/http/axios';

export function listApi(params = {}, url) {
  return defHttp.get({ url, params });
}
export function createApi(params = {}, url) {
  return defHttp.post({ url: url, params });
}
export function editApi(id: number, params = {}, url) {
  return defHttp.put({ url: url + id, params });
}
export function deleteApi(id: number, url) {
  return defHttp.delete({ url: url + id });
}
