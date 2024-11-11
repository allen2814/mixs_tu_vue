import { BasicColumn } from '@/components/Table';

export const columns: BasicColumn[] = [
  {
    title: '标题',
    dataIndex: 'title',
    width: 150,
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
    width: 150,
  },
  {
    title: '发送人数',
    dataIndex: 'view_count',
    width: 80,
  },
  {
    title: '送达人数',
    dataIndex: 'receiver_count',
    width: 80,
  },
  {
    title: '点击人数',
    dataIndex: 'click_count',
    width: 80,
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    width: 150,
  },
  {
    title: '更新时间',
    dataIndex: 'updated_at',
    width: 150,
    defaultHidden: true,
  },
];
