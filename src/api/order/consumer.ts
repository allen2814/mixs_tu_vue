import { defHttp } from '@/utils/http/axios';

//消费行为列表数据
export function consumerList(params: any) {
  return defHttp.get({
    url: '/dashboard/analysis/table',
    params,
  });
}

//导出消费行为列表数据
export function consumerExport(params: any) {
  return defHttp.post(
    {
      url: '/dashboard/analysis/export',
      params,
      responseType: 'blob',
    },
    { isTransformResponse: false },
  );
}
