import { defHttp } from '@/utils/http/axios';

export function getMusicSingerList() {
  return defHttp.get({
    url: '/music/singer/index',
  });
}

export function postMusicSinger(params = {}) {
  return defHttp.post({
    url: '/music/singer/save',
    params,
  });
}
