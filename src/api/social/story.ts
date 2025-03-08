import { defHttp } from '@/utils/http/axios';

export function getStoryList(params: any) {
  return defHttp.get({
    url: '/social/story/index',
    params,
  });
}
// 获取章节详情
export function getStoryMenuDetail(id: number | string) {
  return defHttp.get({
    url: `/novel/novel/detail/${id}`,
  });
}
// 获取章节列表
export function getStoryMenuList(id: number | string) {
  return defHttp.get({
    url: `/novel/chapter/list/${id}`,
  });
}

// 章节编辑
export function storyMenuUpdate(id: number | string, params: any) {
  return defHttp.put({
    url: `/novel/chapter/update/${id}`,
    params,
  });
}
// 章节创建
export function storyMenuCreate(params: any) {
  return defHttp.post({
    url: '/novel/chapter/save',
    params,
  });
}
// 章节删除
export function storyMenuDelete(ids: number) {
  return defHttp.delete({
    url: '/novel/chapter/delete',
    params: { ids },
  });
}

export function storySave(params: any) {
  return defHttp.post({
    url: '/social/story/save',
    params,
  });
}
export function storyUpdate(id: number, params: any) {
  return defHttp.put({
    url: '/social/story/update/' + id,
    params,
  });
}
export function storyDelete(id: number) {
  return defHttp.delete({
    url: '/social/story/delete/' + id,
  });
}

export function changeStatus(id: number, status: number) {
  return defHttp.put<any>({
    url: '/social/story/change/status',
    params: { id: id, status: status },
  });
}

export function storyReview(id: number, params: any) {
  return defHttp.put<any>({ url: `/social/story/review/${id}`, params });
}

export function changeSpread(id: number, status: number) {
  return defHttp.put<any>({
    url: `/social/story/spread/${id}`,
    params: { spread_status: status },
  });
}

export function storyNoticeSave(data: any) {
  return defHttp.post({
    url: '/platform/notice/save',
    params: data,
  });
}
