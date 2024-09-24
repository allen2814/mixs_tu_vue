import { defHttp } from '@/utils/http/axios';

export function getCommentList(params: any) {
  return defHttp.get({
    url: '/social/story/comment/index',
    params,
  });
}

export function deleteComment(id: number) {
  return defHttp.delete({
    url: '/social/story/comment/delete/' + id,
  });
}
export const changeComment = (id: number, value: number, field: string) => {
  return defHttp.put({
    url: '/social/story/comment/status',
    params: { id, value, field },
  });
};
