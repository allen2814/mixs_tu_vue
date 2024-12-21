import { defHttp } from '@/utils/http/axios';

/**
 * 故事分类
 */ export function getStorySortList(params?: any) {
  return defHttp.get({
    url: '/social/sort/index',
    params,
  });
}

/**
 * 故事分类保存
 */
export function storySortSave(params: any) {
  return defHttp.post({
    url: '/social/sort/save',
    params,
  });
}

/**
 * 故事分类编辑
 */
export function storySortUpdate(id: number, params: any) {
  return defHttp.put({
    url: '/social/sort/update/' + id,
    params,
  });
}

/**
 * 故事分类删除
 */
export function storySortDelete(id: number) {
  return defHttp.delete({
    url: '/social/sort/delete/' + id,
  });
}
