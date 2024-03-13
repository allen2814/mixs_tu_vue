import { defHttp } from '@/utils/http/axios';

export function listAlbums(params: any) {
  return defHttp.get<any>({ url: '/album/album/index', params });
}

export function changeStatus(id: number, status: number) {
  return defHttp.put<any>({
    url: '/album/album/change/status',
    params: { id: id, is_delete: status },
  });
}
