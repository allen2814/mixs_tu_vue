import { defHttp } from '@/utils/http/axios';

// 导出-列表
export function exportList(params: any) {
  return defHttp.get({
    url: '/export/index',
    params,
  });
}

// 导出-删除
export function deleteExport(id: string) {
  return defHttp.delete<any>({ url: '/export/delete', params: { id } });
}

// 导出
export function exportApi({
  params,
  name,
  page,
}: {
  params: Record<string, any>;
  name: string;
  page: string;
}) {
  return defHttp.post<any>({ url: '/export/save', data: { name, page, params } });
}

// 导出-下载
export function downloadExport(id: string) {
  return defHttp.post(
    {
      url: `/export/download/${id}`,
      responseType: 'blob',
    },
    { isTransformResponse: false },
  );
}
