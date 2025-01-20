import { defHttp } from '@/utils/http/axios';

// 活动管理-抽奖记录管理列表
export function activityLogList(params: any) {
  return defHttp.get({
    url: '/activity/log/index',
    params,
  });
}
