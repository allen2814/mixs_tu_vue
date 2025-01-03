import { defHttp } from '@/utils/http/axios';

//消费行为列表数据
export function consumerList(path, params: any) {
  return defHttp.get({
    url: path,
    params,
  });
}

//导出消费行为列表数据
export function consumerExport() {
  return defHttp.post(
    {
      url: '/dashboard/analysis/export',
      responseType: 'blob',
    },
    { isTransformResponse: false },
  );
}
