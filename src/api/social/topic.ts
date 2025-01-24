import { defHttp } from '@/utils/http/axios';

export function getTopicList(params: any) {
  return defHttp.get({
    url: '/social/topic/index',
    params,
  });
}

export function getTopicReplyList(params: any) {
  return defHttp.get({
    url: '/social/topic/reply/index',
    params,
  });
}

// 评论恢复
export function putRestoreReply(id: number) {
  return defHttp.put({
    url: '/social/topic/reply/recover/' + id,
  });
}

// 话题管理审核
export function topicReview(id: number, params: any) {
  return defHttp.put<any>({ url: `/social/topic/update/${id}`, params });
}

// 话题管理删除
export function deleteTopic(id: number) {
  return defHttp.delete<any>({ url: `/social/topic/delete/${id}` });
}
