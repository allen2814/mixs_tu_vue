import { BasicColumn, FormSchema } from '@/components/Table';
import dayjs from 'dayjs';

export const columns: BasicColumn[] = [
  {
    title: '渠道名',
    dataIndex: 'name',
  },
  {
    title: '描述',
    dataIndex: 'description',
  },
  {
    title: '分成比例(%)',
    dataIndex: 'promotion_cost_ratio',
    customRender: ({ value }) => {
      return value * 100;
    },
  },
  {
    title: '推广成本(元)',
    dataIndex: 'promotion_cost_money',
    customRender: ({ value }) => {
      return value / 100;
    },
  },
  {
    title: '渠道费率(%)',
    dataIndex: 'promotion_fee_ratio',
    customRender: ({ value }) => {
      return value * 100;
    },
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    customRender: ({ value }) => {
      return dayjs.unix(value).format('YYYY-MM-DD HH:mm:ss');
    },
  },
  {
    title: '更新时间',
    dataIndex: 'updated_at',
    customRender: ({ value }) => {
      return dayjs.unix(value).format('YYYY-MM-DD HH:mm:ss');
    },
  },
];

export const schemas: FormSchema[] = [
  {
    field: 'name',
    label: '渠道名',
    component: 'Input',
    required: true,
  },
  {
    field: 'description',
    label: '渠道描述',
    component: 'InputTextArea',
    componentProps: {
      autosize: true,
      maxlength: 100,
      showCount: true,
    },
  },
  {
    field: 'promotion_cost_ratio',
    label: '分成比例',
    component: 'InputNumber',
    required: true,
    componentProps: {
      max: 100,
      addonAfter: '%',
    },
  },
  {
    field: 'promotion_cost_money',
    label: '推广成本',
    required: true,
    component: 'InputNumber',
    componentProps: {
      addonAfter: '元',
      precision: '2',
    },
  },
  {
    field: 'promotion_fee_ratio',
    label: '渠道费率',
    component: 'InputNumber',
    required: true,
    componentProps: {
      addonAfter: '%',
    },
  },
];
