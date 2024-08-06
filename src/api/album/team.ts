import { defHttp } from '@/utils/http/axios';

export function teamList(params: any) {
  return defHttp.get({
    url: '/album/team/index',
    params,
  });
}
export function teamCreate(params: any) {
  return defHttp.post({
    url: '/album/team/save',
    params,
  });
}
export function teamUpdate(id: number, params: any) {
  return defHttp.put({
    url: '/album/team/update/' + id,
    params,
  });
}
export function teamDelete(id: number) {
  return defHttp.delete({
    url: '/album/team/delete/' + id,
  });
}
export function teamBind(params: any) {
  return defHttp.post({
    url: '/album/team/bind',
    params,
  });
}
export function getTeamBind(id: number) {
  return defHttp.get({
    url: '/album/team/bind/' + id,
  });
}
