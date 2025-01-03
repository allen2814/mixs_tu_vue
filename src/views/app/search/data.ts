import { BasicColumn, FormSchema } from '@/components/Table';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'user_info',
    title: '用户',
  },
  {
    dataIndex: 'keyword',
    title: '搜索词',
  },
  {
    dataIndex: 'search_count',
    title: '搜索条数',
  },
  {
    dataIndex: 'created_at',
    title: '创建时间',
  },
];

export const searchSchemas: FormSchema[] = [
  {
    field: 'keyword',
    label: '搜索词',
    component: 'Input',
  },
  {
    field: 'user_id',
    label: '用户ID',
    component: 'InputNumber',
  },
];
