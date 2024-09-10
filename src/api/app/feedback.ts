import { defHttp } from '@/utils/http/axios';

export function getFeedbackList(params: any) {
  return defHttp.get({
    url: '/app/feedback/index',
    params,
  });
}
