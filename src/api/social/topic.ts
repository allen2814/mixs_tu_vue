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
