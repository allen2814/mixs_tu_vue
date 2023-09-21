import { defHttp } from '/@/utils/http/axios';

export function list(params = {}) {
  return defHttp.get({ url: '/audio/promotion/index', params });
}
