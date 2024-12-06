import { defHttp } from '@/utils/http/axios';

export function getMusicAudioList(params: any) {
  return defHttp.get({
    url: '/music/audio/info/index',
    params,
  });
}
export function createMusicAudio(params = {}) {
  return defHttp.post({ url: '/music/audio/info/save', params });
}
export function editMusicAudio(id: number, params = {}) {
  return defHttp.put({ url: '/music/audio/info/update/' + id, params });
}
export function deleteMusicAudio(id: number) {
  return defHttp.delete({ url: '/music/audio/info/delete/' + id });
}
