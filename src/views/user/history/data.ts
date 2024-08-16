import { BasicColumn } from '@/components/Table';

export const columns: BasicColumn[] = [
  {
    title: '剧集',
    dataIndex: 'album_name',
  },
  {
    title: '总播放用户',
    dataIndex: 'total_play_count',
  },
  {
    title: '总追剧用户',
    dataIndex: 'total_follow_count',
  },
];
