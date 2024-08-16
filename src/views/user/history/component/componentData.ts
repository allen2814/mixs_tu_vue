import { BasicColumn } from '@/components/Table';

export const playSchemas: BasicColumn[] = [
  {
    title: '剧集',
    dataIndex: 'album_name',
    ellipsis: false,
  },
  {
    title: '用户',
    dataIndex: 'user_info',
  },
  {
    title: '音频',
    dataIndex: ['sound', 'full_name'],
    ellipsis: false,
  },
  {
    title: '播放时长',
    dataIndex: 'position',
    width: 80,
    customRender: ({ value }) => {
      return value + '秒';
    },
  },
  {
    title: '首次播放时间',
    dataIndex: 'created_at',
  },
  {
    title: '最后播放时间',
    dataIndex: 'updated_at',
  },
];

export const subSchemas: BasicColumn[] = [
  {
    title: '剧集',
    dataIndex: 'album_name',
    ellipsis: false,
  },
  {
    title: '用户',
    dataIndex: 'user_info',
  },

  {
    title: '添加时间',
    dataIndex: 'created_at',
  },
];
