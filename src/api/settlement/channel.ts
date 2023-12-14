import { defHttp } from '@/utils/http/axios';

export function list(params = {}) {
  return defHttp.get({ url: '/settlement/channel/index', params });
}

export function save(params = {}) {
  return defHttp.post({ url: '/settlement/channel/save', params });
}
export function update(id: Number, params = {}) {
  return defHttp.put({ url: `/settlement/channel/update/${id}`, params });
}
export function destroy(ids: number | number[]) {
  return defHttp.delete({ url: '/settlement/channel/delete', params: { ids: ids } });
}
