import { defHttp } from '/@/utils/http/axios';

enum Api {
  ChapterList = '/audio/chapter/index',
  UpdateChapter = '/audio/chapter/update',
  AddChapter = '/audio/chapter/save',
  DeleteChapter = '/audio/chapter/delete',
}

export function chapterList(params: any) {
  return defHttp.get({ url: Api.ChapterList, params });
}

export function addChapter(params: any) {
  return defHttp.post({ url: Api.AddChapter, params });
}

export function updateChapter(id: number, params: any) {
  return defHttp.put({ url: Api.UpdateChapter + `/${id}`, params });
}

export function deleteChapter(id: number) {
  return defHttp.delete({ url: Api.DeleteChapter, params: { ids: id } });
}
