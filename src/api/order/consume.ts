import { defHttp } from '@/utils/http/axios';

export function reward(params: any) {
  return defHttp.get({
    url: '/order/consume/reward',
    params,
  });
}

export function consume(params: any) {
  return defHttp.get({
    url: '/order/consume/consume',
    params,
  });
}

export function feed(params: any) {
  return defHttp.get({
    url: '/order/role_feeding/index',
    params,
  });
}
