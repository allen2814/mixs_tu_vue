import { defHttp } from '@/utils/http/axios';

export function getMusicRecList(params: any) {
  return defHttp.get({
    url: '/music/rec/index',
    params,
  });
}

export function getMusiCategoryList() {
  return defHttp.get({
    url: '/music/rec/category',
  });
}

export function createMusicRec(params = {}) {
  return defHttp.post({ url: '/music/rec/save', params });
}
export function editMusicRec(id: number, params = {}) {
  return defHttp.put({ url: '/music/rec/update/' + id, params });
}
export function deleteMusicRec(id: number) {
  return defHttp.delete({ url: '/music/rec/delete/' + id });
}
