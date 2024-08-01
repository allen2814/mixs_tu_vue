import { defHttp } from '@/utils/http/axios';

export function incomeList(params = {}) {
  return defHttp.get({
    url: '/settle/month/income/index',
    params,
  });
}
