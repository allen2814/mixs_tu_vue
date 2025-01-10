import { BasicColumn } from '@/components/Table';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'user_id',
    title: '用户ID',
  },
  {
    dataIndex: 'user_name',
    title: '用户名',
    customRender: ({ record }) => {
      return record.user.nickname;
    },
  },
  {
    dataIndex: 'read_time',
    title: '收听时长',
    sorter: true,
    customRender: ({ record }) => {
      return record.read_hour + '小时';
    },
  },
  {
    dataIndex: 'read_count',
    title: '收听剧集数',
    sorter: true,
  },
];
