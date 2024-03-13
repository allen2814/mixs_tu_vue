import { defHttp } from '@/utils/http/axios';

export function listSort(params?: any) {
  return defHttp.get({
    url: '/album/sort/index',
    params,
  });
}

export function sortAdd(params: any) {
  return defHttp.post({
    url: '/album/sort/save',
    params,
  });
}

export function sortUpdate(id: number, params: any) {
  return defHttp.put({
    url: '/album/sort/update/' + id,
    params,
  });
}
export function sortDel(id: any) {
  return defHttp.delete({ url: '/album/sort/delete', params: { id } });
}
