import { defHttp } from '@/utils/http/axios';

export function listAlbums(params: any) {
  return defHttp.get<any>({ url: '/album/album/index', params });
}

export function changeStatus(id: number, status: number) {
  return defHttp.put<any>({
    url: '/album/album/change/status',
    params: { id: id, status: status },
  });
}

export function updateAlbum(ids: number, params: any) {
  return defHttp.put<any>({ url: `/album/album/update/${ids}`, params });
}
export function createAlbum(params: any) {
  return defHttp.post<any>({ url: '/album/album/save', params });
}
export function deleteAlbum(ids: number) {
  return defHttp.delete<any>({ url: `/album/album/delete`, params: { ids } });
}

export function seriesList() {
  return defHttp.get<any>({ url: '/album/album/series' });
}
