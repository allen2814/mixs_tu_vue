import { defHttp } from '/@/utils/http/axios';

enum Api {
  GetAudioList='/audio/novel/index'
}

export function audioList(params={}){
  return defHttp.get({url:Api.GetAudioList,params})
}
