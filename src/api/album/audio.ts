import { defHttp } from '@/utils/http/axios';
import { UploadFileParams } from '#/axios';
import { useGlobSetting } from '@/hooks/setting';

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
export function changeFee(album_sound_id: number, is_free: number) {
  return defHttp.put({
    url: '/album/audio/change/free',
    params: { album_sound_id, is_free },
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

export function audioDuration(params: UploadFileParams) {
  const globSetting = useGlobSetting();
  const apiUrl = globSetting.apiUrl;
  return defHttp.uploadFile(
    {
      url: `${apiUrl}/album/audio/duration`,
    },
    params,
  );
}
/**
 * 获取音频数量
 */
export function counts(album_id: number) {
  return defHttp.get({
    url: '/album/audio/count',
    params: { album_id },
  });
}
export function updateAudio(params: any) {
  return defHttp.put({
    url: '/album/audio/update',
    params,
  });
}
export function addAudio(params: any) {
  return defHttp.post({
    url: '/album/audio/save',
    params,
  });
}

/**
 * 获取音频秒数
 */
export function getDuration(id: any) {
  return defHttp.get({
    url: '/album/audio/duration/' + id,
  });
}
