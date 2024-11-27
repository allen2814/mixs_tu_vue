import { defHttp } from '@/utils/http/axios';

export function getRecommendList(params: any) {
  return defHttp.get({ url: '/featured/album/index', params });
}
export function saveRecommend(params: any) {
  return defHttp.post({ url: '/featured/album/save', params });
}
export function updateRecommend(id: number, params: any) {
  return defHttp.put({ url: '/featured/album/update/' + id, params });
}
export function deleteRecommend(id: number) {
  return defHttp.delete({ url: '/featured/album/delete', params: { ids: id } });
}

export function saveRecCv(params: any) {
  return defHttp.post({
    url: '/featured/cv/save',
    params,
  });
}
export function recCvList(params: any) {
  return defHttp.get({ url: '/featured/cv/index', params });
}

export function updateCv(id: number, params: any) {
  return defHttp.put({ url: '/featured/cv/update/' + id, params });
}

export function deleteCv(id: number) {
  return defHttp.delete({ url: '/featured/cv/delete/' + id });
}
