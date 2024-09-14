import { defHttp } from '@/utils/http/axios';

export function getStoryList(params: any) {
  return defHttp.get({
    url: '/social/story/index',
    params,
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
