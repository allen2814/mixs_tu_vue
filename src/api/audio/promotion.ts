import { defHttp } from '/@/utils/http/axios';

export function list(params = {}) {
  return defHttp.get({ url: '/audio/promotion/index', params });
}

export function save(params = {}) {
  return defHttp.post({ url: '/audio/promotion/save', params });
}

export function update(id, params) {
  return defHttp.put({ url: `/audio/promotion/update/${id}`, params });
}

export function destory(id) {
  return defHttp.delete({ url: '/audio/promotion/delete', params: { ids: id } });
}
