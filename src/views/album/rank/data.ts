import { BasicColumn } from '@/components/Table';

export const cvColumns: BasicColumn[] = [
  {
    title: 'CV',
    dataIndex: ['cv', 'nickname'],
  },
  {
    title: '排序',
    dataIndex: 'sort_order',
    width: 120,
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
    title: '排序',
    dataIndex: 'sort_order',
    width: 120,
    edit: true,
    editComponent: 'InputNumber',
  },
  {
    title: '剧名',
    dataIndex: 'album_name',
    customRender: ({ record }) => {
      return record.album.name + ' ' + record.album.series_name;
    },
  },
  {
    title: '添加时间',
    dataIndex: 'created_at',
    defaultHidden: true,
  },
];

export const hotColumns: BasicColumn[] = [
  {
    title: '排序',
    dataIndex: 'sort_order',
    width: 120,
    edit: true,
    editComponent: 'InputNumber',
  },
  {
    title: '标签',
    dataIndex: 'name',
  },
  {
    title: '添加时间',
    dataIndex: 'created_at',
    defaultHidden: true,
  },
];
