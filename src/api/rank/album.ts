import { defHttp } from '@/utils/http/axios';

//剧集播放排行-列表
export function rankAlbumList(params: any) {
  return defHttp.get({
    url: '/rank/album/index',
    params,
  });
}

//剧集播放排行-热度值编辑
export function rankAlbumUpdate(data) {
  const { album_id } = data;
  return defHttp.put({
    url: `/rank/album/update/${album_id}`,
    data,
  });
}

//剧集播放排行-热度值编辑折线图
export function rankAlbumChart(params: any) {
  return defHttp.get({
    url: '/rank/album/echarts',
    params,
  });
}
