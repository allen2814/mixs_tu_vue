import { defHttp } from '/@/utils/http/axios';

export function list(params = {}) {
  return defHttp.get({ url: '/novel/user/follow/index', params });
}
