import { defHttp } from '@/utils/http/axios';

export function list(params = {}) {
  return defHttp.get({ url: '/settlement/pay/index', params });
}

export function save(params = {}) {
  return defHttp.post({ url: '/settlement/pay/save', params });
}

export function update(id, params = {}) {
  return defHttp.put({ url: `/settlement/pay/update/${id}`, params });
}
export function destory(id) {
  return defHttp.delete({ url: '/settlement/pay/delete', params: { ids: id } });
}
