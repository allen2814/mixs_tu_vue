import { BasicColumn } from '@/components/Table';

export const columns: BasicColumn[] = [
  {
    title: '剧集',
    dataIndex: ['album', 'name'],
  },
  {
    title: '播放量',
    dataIndex: 'play_count',
  },
  {
    title: 'VIP播放量',
    dataIndex: 'vip_play_count',
  },
  {
    title: '播放时长',
    dataIndex: 'duration',
  },
  {
    title: 'VIP播放时长',
    dataIndex: 'vip_duration',
  },
];
