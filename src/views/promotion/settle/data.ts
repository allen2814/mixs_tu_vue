import { BasicColumn } from '@/components/Table';
import { h } from 'vue';
import { Tag } from 'ant-design-vue';

export const tableColumns: BasicColumn[] = [
  {
    title: '关键词',
    dataIndex: ['keyword', 'keyword'],
    ellipsis: false,
  },
  {
    title: '推广用户',
    dataIndex: ['user', 'nickname'],
  },
  {
    title: '充值用户',
    dataIndex: ['payuser', 'nickname'],
  },
  {
    title: '充值单号',
    dataIndex: ['payuser', 'nickname'],
  },
  {
    title: '充值金额',
    dataIndex: 'recharge',
    customRender: ({ value }) => {
      return (value / 100).toFixed(2);
    },
  },
  {
    title: '提成金额',
    dataIndex: 'commission',
    customRender: ({ value }) => {
      return (value / 100).toFixed(2);
    },
  },
  {
    title: '结算状态',
    dataIndex: 'is_balance',
    customRender: ({ value }) => {
      const enable = value === 1;
      const color = enable ? 'green' : 'error';
      const texts = enable ? '已计算' : '未结算';
      return h(Tag, { color: color }, () => texts);
    },
  },
  {
    title: '结算时间',
    dataIndex: 'balance_time',
  },
];
