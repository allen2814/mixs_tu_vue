import { defHttp } from '@/utils/http/axios';

export function listAlbums(params = {}) {
  return defHttp.get({
    url: '/user/history/album',
    params,
  });
}
export function listUsers(params = {}) {
  return defHttp.get({
    url: '/user/history/user',
    params,
  });
}
export function albumUsers(params = {}) {
  return defHttp.get({
    url: '/user/history/album/user',
    params,
  });
}
export function usersAlbum(params = {}) {
  return defHttp.get({
    url: '/user/history/user/album',
    params,
  });
}

//用户管理-收听记录-故事记录
export function usersStory(params = {}) {
  return defHttp.get({
    url: '/user/history/user/story',
    params,
  });
}
export function albumHistory(params = {}) {
  return defHttp.get({
    url: `/user/history/album/list`,
    params,
  });
}

export function subscribeAlbum(params = {}) {
  return defHttp.get({
    url: `/user/history/sub/list`,
    params,
  });
}

export function listStat(params = {}) {
  return defHttp.get({
    url: '/user/history/stat/click',
    params,
  });
}

export function albumStat(params = {}) {
  return defHttp.get({
    url: '/user/history/album/stat',
    params,
  });
}
