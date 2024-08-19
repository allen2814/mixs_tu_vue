import { BasicColumn } from '@/components/Table';

export const columns: BasicColumn[] = [
  {
    title: '剧集',
    dataIndex: 'album_name',
  },
  {
    title: '播放量',
    dataIndex: 'total_play_count',
  },
  {
    title: '播放用户',
    dataIndex: 'total_user_count',
  },
  {
    title: '会员用户',
    dataIndex: 'total_vip_count',
  },
  {
    title: '追剧用户',
    dataIndex: 'total_follow_count',
  },
  {
    title: '付费转化率',
    dataIndex: 'rate',
    customRender: ({ value }) => {
      const rate = value * 100;
      return rate.toFixed(2) + '%';
    },
  },
];
export const userColumns: BasicColumn[] = [
  {
    title: '用户',
    dataIndex: 'user_info',
  },
  {
    title: '总播放数',
    dataIndex: 'total_play_count',
  },
  {
    title: '追剧剧集',
    dataIndex: 'total_follow_count',
  },
];
