import { defHttp } from '@/utils/http/axios';

// 分销管理-剧集列表
export function distributionAlbumList(params: any) {
  return defHttp.get({
    url: '/distribution/album/index',
    params,
  });
}

// 分销管理-别名列表
export function distributionList(params: any) {
  return defHttp.get({
    url: '/distribution/album/list',
    params,
  });
}

// 分销管理-别名编辑

export function putDistribution(id: number, params: { alias_name?: string; product_id?: string }) {
  return defHttp.put<any>({
    url: `/distribution/album/update/${id}`,
    params,
  });
}
// 分销管理-别名创建
export function distributionCreate(data: any) {
  return defHttp.post({
    url: '/distribution/album/save',
    params: data,
  });
}

// 分销管理-别名删除
export function deleteDistribution(id: number) {
  return defHttp.delete<any>({ url: `/distribution/album/delete/${id}` });
}
