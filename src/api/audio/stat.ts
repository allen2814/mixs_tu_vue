import { defHttp } from '@/utils/http/axios';

export function readStat(id: string) {
  return defHttp.get({ url: `/audio/stat/read/${id}` });
}

export function followStat(id: string) {
  return defHttp.get({ url: `/audio/stat/follow/${id}` });
}

export function subStat(id: string) {
  return defHttp.get({ url: `/audio/stat/sub/${id}` });
}
