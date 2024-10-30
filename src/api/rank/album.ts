import { defHttp } from '@/utils/http/axios';

//剧集播放排行-列表
export function rankAlbumList(e: any) {
  const params = { is_commercial: 1, ...e };
  return defHttp.get({
    url: '/rank/album/index',
    params,
  });
}

//剧集播放排行-热度值编辑
export function rankAlbumUpdate(data) {
  console.log(data, 'data');
  const { album_id } = data;
  return defHttp.put({
    url: `/rank/album/update/${album_id}`,
    data,
  });
}
