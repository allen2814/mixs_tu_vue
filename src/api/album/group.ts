import { defHttp } from '@/utils/http/axios';

export function getGroupList(params: any) {
  return defHttp.get({ url: '/album/group/index', params });
}
export function createGroup(params: any) {
  return defHttp.post({ url: '/album/group/save', params });
}
export function updateGroup(id: number, params: any) {
  return defHttp.put({ url: '/album/group/update/' + id, params });
}
export function deleteGroup(id: number) {
  return defHttp.delete({ url: '/album/group/delete', params: { ids: id } });
}
