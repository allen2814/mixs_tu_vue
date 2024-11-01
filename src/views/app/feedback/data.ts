import { BasicColumn } from '@/components/Table';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'user_info',
    title: '反馈用户',
    width: 210,
  },
  {
    dataIndex: 'contact',
    title: '联系方式',
    width: 200,
  },
  {
    dataIndex: 'content',
    title: '反馈内容',
    ellipsis: false,
  },
  {
    dataIndex: 'reply',
    title: '回复内容',
    ellipsis: false,
  },
  {
    dataIndex: 'img_url',
    title: '图片',
    width: 180,
  },
  {
    dataIndex: 'created_at',
    title: '反馈时间',
    width: 180,
  },
];
