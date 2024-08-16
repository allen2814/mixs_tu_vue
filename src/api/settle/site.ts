import { defHttp } from '@/utils/http/axios';

export function siteAlbumIncomeList(params = {}) {
  return defHttp.get({
    url: '/settle/site/album/income/index',
    params,
  });
}

export function siteSurplusList(params = {}) {
  return defHttp.get({
    url: '/settle/site/user/surplus/index',
    params,
  });
}

export function siteIncomeList(params = {}) {
  return defHttp.get({
    url: '/settle/site/income/index',
    params,
  });
}
