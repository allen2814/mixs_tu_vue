import { defHttp } from '@/utils/http/axios';

export function playList(params = {}) {
  return defHttp.get({
    url: '/settle/album/history/index',
    params,
  });
}
export function incomeDetail(params = {}) {
  return defHttp.get({
    url: '/settle/earnings/detail/index',
    params,
  });
}
export function incomeList(params = {}) {
  return defHttp.get({
    url: '/settle/album/income/index',
    params,
  });
}
