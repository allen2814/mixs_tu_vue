import { BasicColumn } from '@/components/Table';
import { h } from 'vue';
import { Badge, Tag } from 'ant-design-vue';
import dayjs from 'dayjs';

export const columns: BasicColumn[] = [
  {
    title: '用户信息',
    dataIndex: 'user_info',
  },
  {
    title: '支付渠道',
    dataIndex: 'pay_type',
    width: 100,
    customRender: ({ value }) => {
      const text = {
        1: '微信',
        2: '微信扫码',
        3: '支付宝',
        4: '苹果内购',
      };
      const color = {
        1: 'green',
        2: 'red',
        3: 'blue',
        4: 'purple',
      };
      return h(Badge, { color: color[value], text: text[value] });
    },
  },
  {
    title: '充值类型',
    width: 100,
    dataIndex: 'rule_type_id',
    customRender: ({ record }) => {
      const { rule } = record;
      const values = rule?.type_id ?? 2;
      const text = {
        1: '胡萝卜',
        2: '包月',
        3: '连续包月',
        4: '包年',
        5: '天',
      };
      const color = {
        1: '#c89932',
        2: '#ffd900',
        3: '#68be8d',
        4: '#00a497',
        5: '#ee827c',
      };
      return h(Tag, { color: color[values] }, () => text[values]);
    },
  },
  {
    title: '支付平台',
    dataIndex: 'rule_category_id',
    width: 100,
    customRender: ({ record }) => {
      const { rule } = record;
      const values = rule?.category_id ?? 2;
      const text = values === 2 ? 'IOS' : 'Android';
      const color = values === 2 ? '#bc64a4' : '#ffec47';
      return h(Badge, { text: text, color: color });
    },
  },
  {
    title: '支付时间',
    dataIndex: 'pay_time',
    width: 180,
    customRender: ({ value }) => {
      if (value) {
        return dayjs.unix(value).format('YYYY-MM-DD HH:mm:ss');
      }
      return '';
    },
  },
  {
    title: '支付金额',
    dataIndex: 'money',
    width: 100,
    customRender: ({ value }) => {
      return (value / 100).toFixed(2) + '元';
    },
  },
  {
    title: '充值规则',
    dataIndex: 'rule_description',
  },
];
