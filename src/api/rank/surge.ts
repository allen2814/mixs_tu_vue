import { defHttp } from '@/utils/http/axios';

// 飙升榜列表
export function listApi(params = {}) {
  return defHttp.get({ url: '/rank/surge/index', params });
}

// 新增飙升榜
export function createApi(params = {}) {
  return defHttp.post({ url: '/rank/surge/save', params });
}

// 编辑飙升榜
export function editApi(id: number, params = {}) {
  return defHttp.put({ url: '/rank/surge/update/' + id, params });
}

// 删除飙升榜
export function deleteApi(id: number) {
  return defHttp.delete({ url: '/rank/surge/delete/' + id });
}
