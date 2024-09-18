import { defHttp } from '@/utils/http/axios';

export function messageList(params = {}) {
  return defHttp.get({ url: '/app/message/index', params });
}
export function messageSave(params: any) {
  return defHttp.post({ url: '/app/message/save', params });
}
export function messageUpdate(id: number, params: any) {
  return defHttp.put({ url: '/app/message/update/' + id, params });
}
export function messageDelete(id: number) {
  return defHttp.delete({ url: '/app/message/delete/' + id });
}
export function pushMessage(params: any, is_dev: boolean) {
  return defHttp.post(
    {
      url: '/app/message/push',
      params: { ...params, is_dev },
    },
    { errorMessageMode: 'message' },
  );
}

export function messageDetail(id: number) {
  return defHttp.get({ url: '/app/message/detail/' + id });
}
