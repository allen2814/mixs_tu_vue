import { BasicColumn } from '@/components/Table';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'userid',
    title: '用户ID',
    defaultHidden: true,
    width: 120,
  },
  {
    dataIndex: ['user', 'nickname'],
    title: '用户',
    width: 200,
  },
  {
    dataIndex: 'keyword',
    title: '关键词',
    width: 200,
  },
  {
    dataIndex: 'searchcount',
    title: '搜索次数',
    width: 100,
  },
  {
    dataIndex: 'result',
    title: '搜索结果',
    ellipsis: false,
  },
];
