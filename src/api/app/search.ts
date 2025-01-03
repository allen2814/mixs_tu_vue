import { defHttp } from '@/utils/http/axios';

// 搜索记录
export function getSearchList(params: any) {
  return defHttp.get({
    url: '/app/search/index',
    params,
  });
}
