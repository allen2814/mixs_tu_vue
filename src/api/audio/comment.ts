import { defHttp } from '@/utils/http/axios';

export function commentList(params = {}) {
  return defHttp.get({ url: '/audio/comment/index', params });
}

export function changeStatus(id: number, status: string, filed: string) {
  return defHttp.put({ url: '/audio/comment/switch', params: { id, status, filed } });
}

export function store(params = {}) {
  return defHttp.post({ url: '/audio/comment/save', params });
}

export function update(id, params) {
  return defHttp.put({ url: `/audio/comment/update/${id}`, params });
}

export function destory(id) {
  return defHttp.delete({ url: '/audio/comment/delete', params: { ids: id } });
}
