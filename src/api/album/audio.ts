import { defHttp } from '@/utils/http/axios';

export function getAudioList(params: any) {
  return defHttp.get({
    url: '/album/audio/index',
    params,
  });
}
export function changeStatus(album_sound_id: number, status: number) {
  return defHttp.put({
    url: '/album/audio/change/status',
    params: { album_sound_id, status },
  });
}
export function changeFee(album_sound_id: number, is_fee: number) {
  return defHttp.put({
    url: '/album/audio/change/free',
    params: { album_sound_id, is_fee },
  });
}
export function changeSort(album_sound_id: number, sort_order: number) {
  return defHttp.put({
    url: '/album/audio/change/order',
    params: { album_sound_id, sort_order },
  });
}
export function deleteAudio(album_sound_id: number) {
  return defHttp.delete({
    url: '/album/audio/delete',
    params: { album_sound_id },
  });
}
