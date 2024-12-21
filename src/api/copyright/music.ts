import { defHttp } from '@/utils/http/axios';

export function copyrightMusicGet(params: any) {
  return defHttp.get<any>({ url: '/copyright/music/index', params });
}
