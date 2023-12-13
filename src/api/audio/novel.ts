import { defHttp } from '/@/utils/http/axios';

enum Api {
  GetAudioList = '/audio/novel/index',
  UpdateAudio = '/audio/novel/update',
  DeleteNovel = '/audio/novel/delete',
  NovelType = '/audio/type/index',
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

export function changeStatus(id: number, status: string | number) {
  return defHttp.put(
    { url: '/audio/novel/changeStatus', params: { id, status } },
    { errorMessageMode: 'modal' },
  );
}

export function deleteNovel(id: number) {
  return defHttp.delete({ url: Api.DeleteNovel, params: { ids: id } });
}

export function typeList(params = {}) {
  return defHttp.get({ url: Api.NovelType, params });
}

export function novelDetail(id: number, params = {}) {
  return defHttp.get({ url: `/audio/novel/detail/${id}`, params });
}

export function role(params = {}) {
  return defHttp.get({ url: '/audio/novel/role', params });
}

export function change(id: number, params = {}) {
  return defHttp.put({ url: `/audio/novel/change/${id}`, params });
}

export function promotion(params) {
  return defHttp.put({ url: '/audio/novel/promotion', params });
}

export function actor(id) {
  return defHttp.get({ url: `/audio/novel/actor/${id}` });
}
