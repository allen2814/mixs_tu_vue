import { defHttp } from '@/utils/http/axios';

export function copyrightAlbumGet(params: any) {
  return defHttp.get<any>({ url: '/copyright/album/index', params });
}
