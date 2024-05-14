import { defHttp } from '@/utils/http/axios';

export function listCategory(params: any) {
  return defHttp.get({ url: '/featured/category/index', params });
}
export function saveCategory(params: any) {
  return defHttp.post({ url: '/featured/category/save', params });
}
export function updateCategory(id: number, params: any) {
  return defHttp.put({ url: '/featured/category/update/' + id, params });
}
export function deleteCategory(id: number) {
  return defHttp.delete({ url: '/featured/category/delete', params: { id } });
}
