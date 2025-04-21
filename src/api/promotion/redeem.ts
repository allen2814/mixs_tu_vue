import { defHttp } from '@/utils/http/axios';

export function getRedeemList(params: any) {
  return defHttp.get({
    url: '/promotion/redeem/index',
    params,
  });
}

export function postRedeemExport(params = {}) {
  return defHttp.post(
    {
      url: '/promotion/redeem/export',
      params,
      responseType: 'blob',
    },
    { isTransformResponse: false },
  );
}

export function createRedeem(params = {}) {
  return defHttp.post({ url: '/promotion/redeem/save', params });
}

export function editRedeem(id: number, params = {}) {
  return defHttp.put({ url: '/promotion/redeem/update/' + id, params });
}

export function getRedeemRecord(id: number) {
  return defHttp.get({ url: `/promotion/redeem/log/${id}` });
}
