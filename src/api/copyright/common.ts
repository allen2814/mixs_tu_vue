import { defHttp } from '@/utils/http/axios';

export function updateCopyright(id: number, params: any, path: string) {
  return defHttp.put<any>({ url: `${path}/${id}`, params });
}
