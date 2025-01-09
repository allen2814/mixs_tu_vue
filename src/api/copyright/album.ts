import { defHttp } from '@/utils/http/axios';

export function copyrightAlbumGet(params: any) {
  const par = {
    ...params,
    show_type: params.show_type ? params.show_type : '1',
  };
  return defHttp.get<any>({ url: '/copyright/album/index', params: par });
}

export function copyrightAlbumSource(params: any) {
  return defHttp.get<any>({ url: '/copyright/album/search', params });
}
