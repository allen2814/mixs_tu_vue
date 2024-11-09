import { defHttp } from '@/utils/http/axios';

export function getCommentList(params: any) {
  return defHttp.get({
    url: '/album/comment/list',
    params,
  });
}
export function changeFilter(id: number, status: number) {
  return defHttp.put({
    url: '/album/comment/change/filter',
    params: { id, status },
  });
}
export function deleteComment(id: number) {
  return defHttp.delete({
    url: '/album/comment/delete',
    params: { id },
  });
}
export function saveComment(params: any) {
  return defHttp.post({
    url: '/album/comment/save',
    params,
  });
}
export function batchSaveComment(params: any) {
  return defHttp.post({
    url: '/album/comment//batch',
    params,
  });
}
export function updateComment(params: any) {
  return defHttp.put({
    url: '/album/comment/update',
    params,
  });
}
export function changeRecommend(id: number, status: number) {
  return defHttp.put({
    url: '/album/comment/change/recommend',
    params: { id, status },
  });
}
export function changeTop(id: number, status: number) {
  return defHttp.put({
    url: '/album/comment/change/top',
    params: { id, status },
  });
}
export function libraryList(params: any) {
  return defHttp.get({
    url: '/album/comment/library/index',
    params,
  });
}

export function librarySave(params: any) {
  return defHttp.post({
    url: '/album/comment/library/save',
    params,
  });
}
export function libraryDelete(id: number) {
  return defHttp.delete({
    url: '/album/comment/library/delete/' + id,
  });
}

//评论列表-恢复
export function putRestore(id: number) {
  return defHttp.put({
    url: `/album/comment/recover/${id}`,
  });
}
