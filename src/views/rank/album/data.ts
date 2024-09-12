import { BasicColumn } from '@/components/Table';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'album',
    title: '剧集',
  },
  {
    dataIndex: 'total_click_sum',
    title: '总播放量',
    defaultSortOrder: 'descend',
    sortDirections: ['descend'],
    sorter: true,
  },
  {
    dataIndex: 'day_click_sum',
    title: '日播放量',
    sortDirections: ['descend'],
    sorter: true,
  },
  {
    dataIndex: 'week_click_sum',
    title: '周播放量',
    sortDirections: ['descend'],
    sorter: true,
  },
  {
    dataIndex: 'month_click_sum',
    title: '月播放量',
    sortDirections: ['descend'],
    sorter: true,
  },
];
