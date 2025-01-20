import { defHttp } from '@/utils/http/axios';

export interface Award {
  name: string; // 奖品名称
  type: 1 | 2 | 3; // 奖品类型: 1=虚拟, 2=实物, 3=无物
  prize_type?: 1 | 2; // 虚拟奖品类型: 1=会员, 2=胡萝卜 (可选)
  type_num?: number; // 虚拟奖品数量 (可选)
  image?: string; // 图片 (可选)
  prize_num: number; // 中奖人数
  prize_rate: number; // 奖品中奖概率
  begin_date: string; // 奖品开始时间
  end_date: string; // 奖品结束时间
  status: 1 | 2; // 奖品状态: 1=正常, 2=禁用
  remark?: string; // 备注说明 (可选)
}

// 活动管理-奖品管理列表
export function awardList(params: any) {
  return defHttp.get({
    url: '/activity/award/index',
    params,
  });
}

// 活动管理-奖品管理创建
export function awardCreate(data: Award) {
  return defHttp.post({
    url: '/activity/award/save',
    params: data,
  });
}

// 活动管理-奖品管理编辑

export function putAward(id: number, params: Award) {
  return defHttp.put<any>({
    url: `/activity/award/update/${id}`,
    params,
  });
}
// 活动管理-奖品管理删除
export function deleteAward(id: number) {
  return defHttp.delete<any>({ url: `/activity/award/delete/${id}` });
}
