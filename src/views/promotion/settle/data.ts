import { BasicColumn } from '@/components/Table';

export const tableColumns: BasicColumn[] = [
  {
    title: '关键词',
    dataIndex: 'keyword',
  },
  {
    title: '推广用户',
    width: 250,
    dataIndex: ['user', 'nickname'],
  },
  {
    title: '充值用户',
    width: 250,
    dataIndex: ['pay_user', 'nickname'],
  },
  {
    title: '充值单号',
    width: 180,
    dataIndex: ['charge', 'sn'],
  },
  {
    title: '充值金额',
    dataIndex: 'recharge',
    width: 120,
    customRender: ({ value }) => {
      return (value / 100).toFixed(2);
    },
  },
  {
    title: '提成金额',
    width: 120,
    dataIndex: 'commission',
    customRender: ({ value }) => {
      return (value / 100).toFixed(2);
    },
  },
  {
    title: '结算信息',
    width: 150,
    dataIndex: 'is_balance',
  },
];
