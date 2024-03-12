import { defHttp } from '@/utils/http/axios';

export function listAlbums(params: any) {
  return defHttp.get<any>({ url: '/album/album/index', params });
}
