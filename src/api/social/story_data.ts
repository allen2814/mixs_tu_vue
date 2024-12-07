import { defHttp } from '@/utils/http/axios';

export function getStoryDataList(params: any) {
  return defHttp.get({
    url: '/userStory/userStory/stat',
    params,
  });
}

export function getDrawerList(params) {
  const { path, user_story_id: id, page, pageSize } = params;
  const url = `/userStory${path}`;
  return defHttp.get({
    url,
    params: { id, page, pageSize },
  });
}
