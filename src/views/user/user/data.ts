import { BasicColumn } from '@/components/Table';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'user_id',
    title: 'ID',
  },
  {
    dataIndex: 'name',
    title: '名称',
  },
  {
    dataIndex: 'status',
    title: '状态',
  },
  {
    dataIndex: 'created_at',
    title: '创建时间',
  },
];
