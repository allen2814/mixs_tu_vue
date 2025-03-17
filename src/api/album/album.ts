import { defHttp } from '@/utils/http/axios';

export function listAlbums(params: any) {
  return defHttp.get<any>({ url: '/album/album/select', params });
}

export function pageAlbums(params: any) {
  return defHttp.get<any>({ url: '/album/album/index', params });
}

export function changeStatus(id: number, status: number) {
  return defHttp.put<any>({
    url: '/album/album/change/status',
    params: { id: id, status: status },
  });
}

export function changeSpread(id: number, status: number) {
  return defHttp.put<any>({
    url: `/album/album/spread/${id}`,
    params: { spread_status: status },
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

export function cvList(album_id: number) {
  return defHttp.get<any>({ url: '/album/album/cv/index', params: { album_id: album_id } });
}
export function createCv(albumId: number, data: any) {
  return defHttp.post<any>({
    url: '/album/album/cv/save',
    params: { albun_id: albumId, data: data },
  });
}

export function albumReview(id: number, params: any) {
  return defHttp.put<any>({ url: `/album/album/review/${id}`, params });
}

export function audioReview(id: number, params: any) {
  return defHttp.put<any>({ url: `/album/audio/review//${id}`, params });
}

export function updateCopyright(id: number, params: any) {
  return defHttp.put<any>({ url: `/album/album/copyright/${id}`, params });
}

export function updateAutoClick(id: number, status: number) {
  return defHttp.put<any>({ url: `/album/album/click/${id}`, params: { status } });
}

export function getCoverColor(url: string) {
  return defHttp.get({
    url: '/album/audio/color',
    params: { url },
  });
}
