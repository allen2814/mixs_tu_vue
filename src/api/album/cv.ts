import { defHttp } from '@/utils/http/axios';

export function getcvList(params: any) {
  return defHttp.get({ url: '/album/cv/index', params });
}
export function createcv(params: any) {
  return defHttp.post({ url: '/album/cv/save', params });
}
export function updatecv(id: number, params: any) {
  return defHttp.put({ url: '/album/cv/update/' + id, params });
}
export function deletecv(id: number) {
  return defHttp.delete({ url: '/album/cv/delete', params: { ids: id } });
}
export function changeStatus(id: number, status: number) {
  return defHttp.put({ url: '/featured/cv/updateCv/' + id, params: { status } });
}
export function getInfoList(params: any) {
  return defHttp.get({ url: '/album/cv/info', params });
}
