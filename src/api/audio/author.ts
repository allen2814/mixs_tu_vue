import { defHttp } from '/@/utils/http/axios';

enum Api {
  GetAudioAuthor = '/audio/author/index',
}

export function authorList(params = {}) {
  return defHttp.get({ url: Api.GetAudioAuthor, params });
}
