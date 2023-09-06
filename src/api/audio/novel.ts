import { defHttp } from '/@/utils/http/axios';

enum Api {
  GetAudioList = '/audio/novel/index',
  UpdateAudio = '/audio/novel/update',
}

export function audioList(params = {}) {
  return defHttp.get({ url: Api.GetAudioList, params });
}

export function audioSave(params = {}) {
  return defHttp.post({ url: Api.GetAudioList, params });
}
export function update(id: number, params: any) {
  return defHttp.put({ url: Api.UpdateAudio + `/${id}`, params });
}
