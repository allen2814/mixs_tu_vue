import { BasicColumn } from '@/components/Table';

export const columns: BasicColumn[] = [
  {
    title: '位置',
    dataIndex: 'position_id',
    customRender: ({ value }) => {
      switch (value) {
        case 1:
          return '首页活动位';
        default:
          return '其他';
      }
    },
  },
  {
    title: '图片',
    dataIndex: 'image',
  },
  {
    title: '链接类型',
    dataIndex: 'link_type',
    customRender: ({ value }) => {
      switch (value) {
        case 1:
          return '站内';
        default:
          return '站外';
      }
    },
  },
  {
    title: '链接地址',
    dataIndex: 'link_url',
  },
  {
    title: '排序',
    dataIndex: 'sort_order',
    defaultHidden: true,
  },
  {
    title: '状态',
    dataIndex: 'status',
    customRender: ({ value }) => {
      switch (value) {
        case 1:
          return '启用';
        default:
          return '禁用';
      }
    },
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
  },
  {
    title: '生效时间',
    dataIndex: 'start_time',
  },
  {
    title: '失效时间',
    dataIndex: 'end_time',
  },
];
