import { defHttp } from '@/utils/http/axios';

export function getRecommendList(params: any) {
  return defHttp.get({ url: '/featured/album/index', params });
}
