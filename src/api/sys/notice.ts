import { defHttp } from '@/utils/http/axios';

enum Api {
  NoticeList = '/system/notice/index',
  NoticeSave = '/system/notice/save',
  NoticeUpdate = '/system/notice/update/{id}',
  NoticeDelete = '/system/notice/delete',
}
export function list(params: any) {
  return defHttp.get({
    url: Api.NoticeList,
    params,
  });
}
export function update(id, data: any) {
  return defHttp.put({
    url: Api.NoticeUpdate.replace('{id}', id),
    params: data,
  });
}
export function save(data: any) {
  return defHttp.post({
    url: Api.NoticeSave,
    params: data,
  });
}
export function del(id) {
  return defHttp.delete({
    url: Api.NoticeDelete,
    params: { ids: id },
  });
}

// 平台用户列表
export function platformUserList(params) {
  return defHttp.get({
    url: '/system/notice/platform/user',
    params,
  });
}
