import { BasicColumn } from '@/components/Table';
import { FormSchema } from '/@/components/Form';
import dayjs, { Dayjs } from 'dayjs';
import { h } from 'vue';
import { Tag } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'sn',
    title: '订单号',
  },
  {
    dataIndex: 'info',
    title: '订单信息',
  },
  {
    dataIndex: 'user',
    title: '用户',
  },
  {
    dataIndex: 'status',
    title: '订单状态',
    customRender: ({ value }) => {
      const enable = value === 1;
      const color = enable ? 'green' : 'pink';
      const texts = enable ? '已支付' : '未支付';
      return h(Tag, { color: color }, () => texts);
    },
  },
  {
    dataIndex: 'money',
    title: '金额信息',
  },
  {
    dataIndex: 'time',
    title: '订单时间',
  },
  {
    dataIndex: 'remark',
    title: '备注',
  },
];

export const search: FormSchema[] = [
  {
    field: 'sn',
    label: '订单号',
    component: 'Input',
  },
  {
    field: 'userid',
    label: '用户ID',
    component: 'InputNumber',
  },
  {
    field: 'nickname',
    label: '用户昵称',
    component: 'Input',
  },
  {
    field: 'status',
    label: '订单状态',
    component: 'Select',
    componentProps: {
      options: [
        {
          label: '已支付',
          value: 1,
        },
        {
          label: '未支付',
          value: 0,
        },
      ],
    },
  },
  {
    field: 'addtime',
    label: '下单时间',
    component: 'RangePicker',
    colProps: {
      span: 12,
    },
    componentProps: ({ formModel }) => {
      return {
        showTime: true,
        disabledDate: (current: Dayjs) => {
          return current && current > dayjs().endOf('day');
        },
      };
    },
  },
  {
    field: 'paytime',
    label: '支付时间',
    component: 'RangePicker',
    colProps: {
      span: 12,
    },
    componentProps: ({ formModel }) => {
      return {
        showTime: true,
        disabledDate: (current: Dayjs) => {
          return current && current > dayjs().endOf('day');
        },
      };
    },
  },
];
