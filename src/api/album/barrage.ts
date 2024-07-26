import { defHttp } from '@/utils/http/axios';

export function getBarrageList(params: any) {
  return defHttp.get({
    url: '/album/barrage/index',
    params,
  });
}
export function deleteBarrage(id: number) {
  return defHttp.delete({
    url: '/album/barrage/delete',
    data: { id },
  });
}
export function saveBarrage(params: any) {
  return defHttp.post({
    url: '/album/barrage/save',
    data: params,
  });
}
export function updateBarrage(params: any) {
  return defHttp.put({
    url: '/album/barrage/update',
    data: params,
  });
}
export function changeStatus(id: number, status: number) {
  return defHttp.put({
    url: '/album/barrage/change/status',
    data: { id, status },
  });
}

/**
 * 批量添加弹幕
 */
export function batchAdd(params: any) {
  return defHttp.post({
    url: '/album/barrage/batch/add',
    data: params,
  });
}
