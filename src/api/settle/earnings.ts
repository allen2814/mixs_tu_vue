import { defHttp } from '@/utils/http/axios';

export function incomeList(params = {}) {
  return defHttp.get({
    url: '/settle/month/income/index',
    params,
  });
}

export function incomeUpdate(id: number, params: { subsidy_income: number }) {
  return defHttp.put({
    url: '/settle/album/income/subsidy/' + id,
    params,
  });
}
