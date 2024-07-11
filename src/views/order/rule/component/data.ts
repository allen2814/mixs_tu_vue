import { FormSchema } from '@/components/Form';

export const schemas: FormSchema[] = [
  {
    label: '客户端',
    field: 'category_id',
    component: 'RadioGroup',
    required: true,
    defaultValue: 1,
    componentProps: {
      options: [
        { label: 'Android', value: 1 },
        { label: 'IOS', value: 2 },
      ],
    },
  },
  {
    label: '类型',
    field: 'type_id',
    component: 'RadioGroup',
    required: true,
    defaultValue: 1,
    componentProps: {
      options: [
        { label: '币', value: 1 },
        { label: '包月', value: 2 },
        { label: '连续包月', value: 3 },
        { label: '包年', value: 4 },
      ],
    },
  },
  {
    label: '名称',
    field: 'name',
    component: 'Input',
    required: true,
  },
  {
    field: 'egold',
    label: '赠币',
    component: 'InputNumber',
    required: true,
    defaultValue: 1,
    componentProps: {
      min: 1,
      max: 5000,
      precision: 0,
    },
    ifShow: ({ values }) => {
      return values.type_id === 1;
    },
  },
  {
    field: 'coupon',
    label: '赠券',
    required: true,
    defaultValue: 0,
    component: 'InputNumber',
    componentProps: {
      min: 0,
      max: 5000,
      precision: 0,
    },
    ifShow: ({ values }) => {
      return values.type_id === 1;
    },
  },
  {
    field: 'month_time',
    label: '包月天数',
    required: true,
    defaultValue: 30,
    component: 'InputNumber',
    componentProps: {
      min: 1,
      max: 500,
      precision: 0,
      addonAfter: '天',
    },
    ifShow: ({ values }) => {
      return values.type_id === 2 || values.type_id === 3;
    },
  },
  {
    field: 'year_day',
    label: '包年天数',
    required: true,
    defaultValue: 365,
    component: 'InputNumber',
    componentProps: {
      min: 1,
      max: 500,
      precision: 0,
      addonAfter: '天',
    },
    ifShow: ({ values }) => {
      return values.type_id === 4;
    },
  },
  {
    field: 'sort_order',
    label: '排序',
    defaultValue: 1,
    component: 'InputNumber',
    required: true,
    helpMessage: '数字越大越靠前',
    componentProps: {
      min: 1,
      max: 100,
      precision: 0,
    },
  },
  {
    field: 'money',
    label: '价格',
    component: 'InputNumber',
    required: true,
    defaultValue: 1,
    componentProps: {
      addonAfter: '元',
      min: 1,
      max: 5000,
      precision: 2,
    },
  },
  {
    field: 'status',
    label: '状态',
    component: 'RadioGroup',
    required: true,
    defaultValue: 1,
    componentProps: {
      options: [
        { label: '正常', value: 1 },
        { label: '隐藏', value: 2 },
      ],
    },
  },
  {
    field: 'description',
    label: '介绍',
    component: 'InputTextArea',
    colProps: { span: 24 },
    componentProps: {
      autoSize: { minRows: 2, maxRows: 5 },
    },
  },
  {
    field: 'desc_1',
    label: '说明1',
    component: 'InputTextArea',
    colProps: { span: 24 },
    componentProps: {
      autoSize: { minRows: 2, maxRows: 5 },
    },
  },
  {
    field: 'desc_2',
    label: '说明2',
    component: 'InputTextArea',
    colProps: { span: 24 },
    componentProps: {
      autoSize: { minRows: 2, maxRows: 5 },
    },
  },
  {
    field: 'desc_3',
    label: '说明3',
    component: 'InputTextArea',
    colProps: { span: 24 },
    componentProps: {
      autoSize: { minRows: 2, maxRows: 5 },
    },
  },
];
