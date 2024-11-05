import { defHttp } from '@/utils/http/axios';

//APP管理-敏感词管理列表
export function sensitiveList(params = {}) {
  return defHttp.get({ url: '/app/sensitive/index', params });
}

//APP管理-添加敏感词
export function addSensitive(params: { name: string }) {
  return defHttp.post({ url: '/app/sensitive/save', params });
}

//APP管理-删除敏感词
export function deleteSensitive(sensitive_words_id: number) {
  return defHttp.delete({ url: `/app/sensitive/delete/${sensitive_words_id}` });
}
