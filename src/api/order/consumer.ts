import { defHttp } from '@/utils/http/axios';

//消费行为列表数据
export function consumerList(params: any) {
  return defHttp.get({
    url: '/dashboard/analysis/table',
    params,
  });
}
