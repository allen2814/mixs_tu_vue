import { BasicColumn } from '@/components/Table';
import { h } from 'vue';
import { Badge, Tag } from 'ant-design-vue';
import dayjs from 'dayjs';

export const columns: BasicColumn[] = [
  {
    title: '订单编号',
    dataIndex: 'id',
    width: 80,
    defaultHidden: true,
  },
  {
    title: '订单号',
    dataIndex: 'sn',
    ellipsis: false,
  },
  {
    title: '支付单号',
    dataIndex: 'paysn',
    ellipsis: false,
  },
  {
    title: '订单状态',
    width: 100,
    dataIndex: 'status',
    customRender: ({ value }) => {
      const text = value === 1 ? '已支付' : '未支付';
      const color = value === 1 ? 'green' : 'red';
      return h(Tag, { color }, () => text);
    },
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
    dataIndex: 'charge_type',
    customRender: ({ value }) => {
      const text = value === 1 ? '币' : '包月';
      const color = value === 1 ? '#bc64a4' : '#e6b422';
      return h(Tag, { color }, () => text);
    },
  },
  {
    title: '充值信息',
    dataIndex: 'charge_info',
  },
  {
    title: '用户信息',
    dataIndex: 'user_info',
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
    title: '备注信息',
    dataIndex: 'remark',
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    width: 180,
  },
  {
    title: '更新时间',
    dataIndex: 'updated_at',
    width: 180,
    defaultHidden: true,
  },
];
