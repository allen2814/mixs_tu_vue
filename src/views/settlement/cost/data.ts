import { BasicColumn } from '@/components/Table';
import { h } from 'vue';
import { Tag } from 'ant-design-vue';
import dayjs from 'dayjs';

export const columns: BasicColumn[] = [
  {
    title: '用户名',
    dataIndex: ['user', 'nickname'],
    ellipsis: false,
  },
  {
    title: '作品',
    dataIndex: ['novel', 'articlename'],
    ellipsis: false,
    width: 220,
  },
  {
    title: '类型',
    dataIndex: 'cost_type',
    width: 80,
    customRender: ({ value }) => {
      const color = value === 1 ? '#c7dc68' : '#bc763c';
      const text = value === 1 ? '单订' : 'V订';
      return h(Tag, { color }, () => text);
    },
  },
  {
    dataIndex: 'promotion_cost_money',
    title: '推广成本',
  },
  {
    dataIndex: 'promotion_fee',
    title: '渠道费',
  },
  {
    dataIndex: 'recharge_gross_income',
    title: '充值毛收入',
  },
  {
    dataIndex: 'recharge_purchasing_power',
    title: '充值购买力',
    width: 80,
  },
  {
    dataIndex: 'novel_price',
    title: '作品价格',
  },
  {
    dataIndex: 'income_before_sharing',
    title: '分成前收入',
  },
  {
    dataIndex: 'promotion_costs',
    title: '推广陈本',
  },
  {
    dataIndex: 'promotion_cost_ratio',
    title: '分成比例',
    width: 80,
  },
  {
    dataIndex: 'settlement_fee',
    title: '结算金额',
    fixed: 'right',
  },
  {
    dataIndex: 'sellement_time',
    title: '结算时间',
    fixed: 'right',
    customRender: ({ value }) => {
      if (value) {
        return dayjs.unix(value).format('YYYY-MM-DD HH:mm:ss');
      }
    },
  },
];
