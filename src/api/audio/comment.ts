import { defHttp } from '@/utils/http/axios';

export function commentList(params = {}) {
  return defHttp.get({ url: '/audio/comment/index', params });
}

export function changeStatus(id: number, status: string, filed: string) {
  return defHttp.put({ url: '/audio/comment/switch', params: { id, status, filed } });
}
