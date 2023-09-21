import { BasicColumn } from '@/components/Table';

export const tableColumns: BasicColumn[] = [
  {
    title: '关联短播剧',
    dataIndex: ['novel', 'articlename'],
  },
  {
    title: '绑定用户',
    dataIndex: ['user', 'nickname'],
  },
  {
    title: '关键词',
    dataIndex: 'keyword',
  },
  {
    title: '分成比例/%',
    dataIndex: 'promotion_cost_ratio',
    customRender: ({ value }) => {
      return value * 100;
    },
  },
  {
    title: '推广成本/元',
    dataIndex: 'promotion_cost_money',
    customRender: ({ value }) => {
      return (value / 100).toFixed(2);
    },
  },
  {
    title: '渠道费率/%',
    dataIndex: 'promotion_fee_ratio',
    customRender: ({ value }) => {
      return value * 100;
    },
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
  },
  {
    title: '更新时间',
    dataIndex: 'updated_at',
    defaultHidden: true,
  },
];
