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
      if (!record.user) return null;
      return record.user.nickname;
    },
  },
  {
    dataIndex: 'read_time',
    title: '收听时长',
    sorter: true,
    customRender: ({ record }) => {
      if (!record.read_hour) return null;
      return record.read_hour + '小时';
    },
  },
  {
    dataIndex: 'read_count',
    title: '收听音频数',
    sorter: true,
  },
];
