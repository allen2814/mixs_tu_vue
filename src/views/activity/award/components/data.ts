import { FormSchema } from '@/components/Form';

export const schemas: FormSchema[] = [
  {
    field: 'name',
    label: '奖品名称',
    component: 'Input',
  },
  {
    field: 'type',
    label: '奖品类型',
    component: 'Select',
    componentProps: {
      options: [
        { label: '虚拟奖品', value: 1 },
        { label: '实物奖品', value: 2 },
        { label: '感谢参与', value: 3 },
      ],
    },
    required: true,
  },
  {
    field: 'prize_type',
    label: '奖品类型',
    component: 'Select',
    componentProps: {
      options: [
        { label: '会员', value: 1 },
        { label: '胡萝卜', value: 2 },
      ],
    },
    required: true,
    ifShow: ({ values }) => {
      return values.type === 1;
    },
  },
  {
    field: 'type_num',
    label: '虚拟奖品数量',
    component: 'InputNumber',
    componentProps: {
      min: 1,
    },
    required: true,
    ifShow: ({ values }) => {
      return values.type === 1;
    },
    suffix: ({ values }) => {
      return values.prize_type === 1 ? '天' : '个';
    },
  },
  {
    field: 'prize_num',
    label: '中奖人数',
    component: 'InputNumber',
    helpMessage: '填写“0”代表无限制',
    componentProps: {
      min: 0,
    },
    required: true,
  },
  {
    field: 'prize_rate',
    label: '中奖概率',
    component: 'InputNumber',
    helpMessage: '0~99',
    componentProps: {
      min: 0,
      max: 99,
    },
    required: true,
    suffix: '%',
  },
  {
    field: 'date',
    component: 'RangePicker',
    componentProps: {
      showTime: true,
    },
    label: '奖品入奖池时间',
    helpMessage: '奖品进入抽奖池的开始时间、结束时间',
    required: true,
  },
  {
    field: 'status',
    label: '奖品状态',
    component: 'Select',
    componentProps: {
      options: [
        { label: '正常', value: 1 },
        { label: '禁用', value: 2 },
      ],
    },
    required: true,
  },
  {
    field: 'image',
    label: '奖品图片',
    component: 'ImageUpload',
    required: true,
    componentProps: {
      uploadParams: {
        storage_mode: 2,
      },
      path: '/activity/cover/',
      direct: true,
      accept: ['jpg', 'png', 'webp'],
      name: 'img',
      maxSize: 5,
      maxNumber: 1,
      multiple: false,
    },
  },
  {
    field: 'remark',
    label: '奖品备注',
    component: 'Input',
  },
];
