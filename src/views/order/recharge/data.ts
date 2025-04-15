import { BasicColumn, FormSchema } from '@/components/Table';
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
    title: '用户信息',
    width: 150,
    dataIndex: 'user_info',
  },
  {
    title: '累计充值',
    width: 130,
    dataIndex: 'total',
  },
  {
    title: '订单号',
    dataIndex: 'sn',
    width: 130,
    ellipsis: false,
  },
  {
    title: '支付单号',
    dataIndex: 'paysn',
    width: 130,
    ellipsis: false,
    defaultHidden: true,
  },
  {
    title: '订单状态',
    width: 80,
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
    dataIndex: 'rule_type_id',
    customRender: ({ record: { rule: { type_id } = {} } = {} }) => {
      const values = type_id ?? 2;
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
    customRender: ({ record: { rule: { category_id } = {} } = {} }) => {
      const text = category_id === 2 ? 'IOS' : 'Android';
      const color = category_id === 2 ? '#bc64a4' : '#ffec47';
      return h(Badge, { text, color });
    },
  },
  {
    title: '充值信息',
    dataIndex: 'charge_info',
    width: 100,
  },
  {
    title: '支付时间',
    dataIndex: 'pay_time',
    width: 150,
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
    title: '下单时间',
    dataIndex: 'created_at',
    width: 150,
  },
  {
    title: '更新时间',
    dataIndex: 'updated_at',
    width: 150,
    defaultHidden: true,
  },
  {
    title: '充值规则',
    dataIndex: 'rule_description',
    defaultHidden: true,
    width: 120,
  },
  {
    title: '备注信息',
    dataIndex: 'remark',
    width: 100,
  },
];
export const searchFormSchema: FormSchema[] = [
  {
    label: '用户ID',
    field: 'user_id',
    component: 'InputNumber',
  },
  {
    label: '订单号',
    field: 'sn',
    component: 'Input',
  },
  {
    label: '支付渠道',
    field: 'pay_type',
    component: 'Select',
    componentProps: {
      options: [
        { label: '微信', value: 1 },
        { label: '微信扫码', value: 2 },
        { label: '支付宝', value: 3 },
        { label: '苹果内购', value: 4 },
      ],
    },
  },
  {
    label: '充值类型',
    field: 'charge_type_rule',
    component: 'Select',
    componentProps: {
      options: [
        { label: '胡萝卜', value: 1 },
        { label: '包月', value: 2 },
        { label: '连续包月', value: 3 },
        { label: '包年', value: 4 },
        { label: '天', value: 5 },
      ],
    },
  },
  {
    label: '支付平台',
    field: 'category_id',
    component: 'Select',
    componentProps: {
      options: [
        { label: 'IOS', value: 2 },
        { label: 'Android', value: 1 },
      ],
    },
  },
  {
    label: '订单状态',
    field: 'status',
    component: 'Select',
    componentProps: {
      options: [
        { label: '已支付', value: 1 },
        { label: '未支付', value: 0 },
      ],
    },
  },
  // {
  //   label: '广告用户',
  //   field: 'is_ad',
  //   component: 'Select',
  //   componentProps: {
  //     options: [
  //       { label: '是', value: 1 },
  //       { label: '否', value: 2 },
  //     ],
  //   },
  // },
  {
    label: '下单时间',
    field: 'pay_time',
    component: 'RangePicker',
    componentProps: {
      valueFormat: 'YYYY-MM-DD HH:mm:ss',
      format: 'YYYY-MM-DD HH:mm:ss',
      showTime: {
        format: 'HH:mm',
      },
    },
    colProps: {
      md: 8,
      xl: 8,
    },
  },
];
