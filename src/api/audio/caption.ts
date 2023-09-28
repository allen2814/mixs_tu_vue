import { defHttp } from '/@/utils/http/axios';

export function captionList(params = {}) {
  return defHttp.get({ url: '/audio/caption/index', params });
}

export function changeStatus(id: number, status: string, filed: string) {
  return defHttp.put({ url: '/audio/caption/switch', params: { id, status, filed } });
}

export function store(params = {}) {
  return defHttp.post({ url: '/audio/caption/save', params });
}

export function update(id, params) {
  return defHttp.put({ url: `/audio/caption/update/${id}`, params });
}

export function destory(id) {
  return defHttp.delete({ url: '/audio/caption/delete', params: { ids: id } });
}
