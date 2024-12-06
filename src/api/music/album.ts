import { defHttp } from '@/utils/http/axios';

export function getMusicAlbumList(params: any) {
  return defHttp.get({
    url: '/music/album/index',
    params,
  });
}

export function createMusicAlbum(params = {}) {
  return defHttp.post({ url: '/music/album/save', params });
}
export function editMusicAlbum(id: number, params = {}) {
  return defHttp.put({ url: '/music/album/update/' + id, params });
}
export function deleteMusicAlbum(id: number) {
  return defHttp.delete({ url: '/music/album/delete/' + id });
}
