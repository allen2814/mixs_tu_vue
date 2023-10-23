import { defHttp } from '/@/utils/http/axios';

export function list(params = {}) {
  return defHttp.get({ url: '/promotion/keyword/index', params });
}

export function save(params = {}) {
  return defHttp.post({ url: '/promotion/keyword/save', params });
}

export function update(id, params) {
  return defHttp.put({ url: `/promotion/keyword/update/${id}`, params });
}

export function destory(id) {
  return defHttp.delete({ url: '/promotion/keyword/delete', params: { ids: id } });
}
