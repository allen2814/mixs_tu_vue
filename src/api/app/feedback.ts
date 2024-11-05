import { defHttp } from '@/utils/http/axios';

// 用户反馈列表数据
export function getFeedbackList(params: any) {
  return defHttp.get({
    url: '/app/feedback/index',
    params,
  });
}

// 用户反馈列表-内容回复
export function feedbackReply(data: any) {
  const { system_user_feedback_id, ...arg } = data ?? {};
  return defHttp.post({
    url: `/app/feedback/reply/${system_user_feedback_id}`,
    params: arg,
  });
}
