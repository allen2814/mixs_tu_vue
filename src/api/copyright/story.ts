import { defHttp } from '@/utils/http/axios';

export function copyrightStoryGet(params: any) {
  return defHttp.get<any>({ url: '/copyright/story/index', params });
}

export function copyrightStoryOriginGet(params: any) {
  return defHttp.get<any>({ url: '/copyright/story/source', params });
}
