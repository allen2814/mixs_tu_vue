import { BasicColumn } from '@/components/Table';

export const cvColumns: BasicColumn[] = [
  {
    title: 'CV',
    dataIndex: ['cv', 'nickname'],
  },
  {
    title: '排序',
    dataIndex: 'sort_order',
    edit: true,
    editComponent: 'InputNumber',
  },
  {
    title: '添加时间',
    dataIndex: 'created_at',
    defaultHidden: true,
  },
];
export const albumColumns: BasicColumn[] = [
  {
    title: '剧名',
    dataIndex: ['album', 'name'],
  },
  {
    title: '排序',
    dataIndex: 'sort_order',
    edit: true,
    editComponent: 'InputNumber',
  },
  {
    title: '添加时间',
    dataIndex: 'created_at',
    defaultHidden: true,
  },
];
