import { defHttp } from '@/utils/http/axios';

export function copyrightAlbumGet(params: any) {
  return defHttp.get<any>({ url: '/copyright/album/index', params });
}
export function copyrightAlbumPut(id: number, status: number) {
  return defHttp.put<any>({
    url: '/album/album/change/status',
    params: { id: id, status: status },
  });
}
