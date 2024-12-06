import { defHttp } from '@/utils/http/axios';

export function list(params: any) {
  return defHttp.get({ url: '/system/attachment/index', params });
}

export function attachmentDelete(params: any) {
  return defHttp.delete({ url: '/system/attachment/delete', params });
}
