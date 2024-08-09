import { defHttp } from '@/utils/http/axios';

export function albumList(params = {}) {
  return defHttp.get({ url: '/album/rank/album/index', params });
}
export function albumAdd(params = {}) {
  return defHttp.post({ url: '/album/rank/album/save', params });
}
export function albumEdit(id: number, params = {}) {
  return defHttp.post({ url: '/album/rank/album/update/' + id, params });
}
export function albumDel(id: number) {
  return defHttp.post({ url: '/album/rank/album/delete/' + id });
}

export function cvList(params = {}) {
  return defHttp.get({ url: '/album/rank/cv/index', params });
}
export function cvAdd(params = {}) {
  return defHttp.post({ url: '/album/rank/cv/save', params });
}
export function cvEdit(id: number, params = {}) {
  return defHttp.post({ url: '/album/rank/cv/update/' + id, params });
}
export function cvDel(id: number) {
  return defHttp.post({ url: '/album/rank/cv/delete/' + id });
}
