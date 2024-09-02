import { BasicColumn } from '@/components/Table';

export const columns: BasicColumn[] = [
  {
    title: '标题',
    dataIndex: 'title',
    width: 250,
    ellipsis: false,
  },
  {
    title: '内容',
    dataIndex: 'message_content',
    ellipsis: false,
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 80,
  },
  {
    title: '接收人数',
    dataIndex: 'receiver_count',
    width: 80,
  },
  {
    title: '查看人数',
    dataIndex: 'view_count',
    width: 80,
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    width: 150,
  },
];
