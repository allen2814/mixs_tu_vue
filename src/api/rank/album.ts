import { defHttp } from '@/utils/http/axios';

export function rankAlbumList(params: any) {
  return defHttp.get({
    url: '/rank/album/index',
    params,
  });
}
