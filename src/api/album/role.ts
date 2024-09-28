import { defHttp } from '@/utils/http/axios';

export function albumRoleList(params = {}) {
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

export function roleList(params = {}) {
  return defHttp.get({ url: '/album/role/list', params });
}
export function AlbumRoleDelete(id: number, albumid: number) {
  return defHttp.delete({
    url: '/album/role/album/delete',
    params: { role_id: id, album_id: albumid },
  });
}
