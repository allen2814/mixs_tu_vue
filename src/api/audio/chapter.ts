import { defHttp } from '/@/utils/http/axios';

enum Api {
  ChapterList = '/audio/chapter/index',
  UpdateChapter = '/audio/chapter/update',
}

export function chapterList(params: any) {
  return defHttp.get({ url: Api.ChapterList, params });
}
