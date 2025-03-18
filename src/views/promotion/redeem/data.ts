import { BasicColumn, FormSchema } from '@/components/Table';
import { Badge, Tag } from 'ant-design-vue';
import { h } from 'vue';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'card_no',
    title: '卡号',
  },
  {
    dataIndex: 'name',
    title: '兑换码名称',
  },
  {
    dataIndex: 'type',
    title: '卡类型',
    customRender: ({ value }) => {
      const color = {
        1: '#68be8d',
        2: '#cd5e3c',
      };
      const text = {
        1: 'SVIP',
        2: 'VIP',
      };
      return h(Badge, { color: color[value], text: text[value] });
    },
  },
  {
    dataIndex: 'code',
    title: '兑换码',
  },
  {
    dataIndex: 'status',
    title: '兑换状态',
    customRender: ({ value }) => {
      const color = value === '1' ? 'green' : 'red';
      const text = value === '1' ? '未兑换' : '已兑换';
      return h(Tag, { color }, () => text);
    },
  },
  {
    dataIndex: 'price',
    title: '实际销售金额',
  },
  {
    dataIndex: 'channel',
    title: '兑换渠道',
  },
  {
    dataIndex: 'expire_date',
    title: '过期时间',
  },
  {
    dataIndex: 'days',
    title: '时长/天',
  },
  {
    dataIndex: 'is_effective',
    title: '兑换码状态',
    customRender: ({ value }) => {
      const color = value === '1' ? 'green' : 'red';
      const text = value === '1' ? '有效' : '无效';
      return h(Tag, { color }, () => text);
    },
  },
  {
    dataIndex: 'created_at',
    title: '入库时间',
  },
  {
    dataIndex: 'updated_at',
    title: '更新日期',
  },
];

export const searchSchemas: FormSchema[] = [
  {
    field: 'name',
    label: '名称',
    component: 'Input',
  },
  {
    field: 'type',
    label: '卡类型',
    component: 'Select',
    componentProps: {
      options: [
        {
          label: 'SVIP',
          value: 1,
        },
        {
          label: 'VIP',
          value: 2,
        },
      ],
    },
  },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    componentProps: {
      options: [
        {
          label: '未兑换',
          value: '1',
        },
        {
          label: '已兑换',
          value: '2',
        },
      ],
    },
  },
  {
    field: 'channel',
    label: '渠道',
    component: 'Input',
  },
];

export const schemas: FormSchema[] = [
  {
    field: 'name',
    label: '名称',
    component: 'Input',
    componentProps: {
      maxlength: 50,
    },
    required: true,
  },
  {
    label: '卡类型',
    field: 'type',
    component: 'Select',
    defaultValue: 1,
    required: true,
    componentProps: {
      options: [
        {
          label: 'SVIP',
          value: 1,
        },
        {
          label: 'VIP',
          value: 2,
        },
      ],
    },
  },
  {
    field: 'channel',
    label: '渠道',
    component: 'Input',
    componentProps: {
      maxlength: 20,
    },
    required: true,
  },
  {
    field: 'expire_date',
    label: '到期日期',
    component: 'DatePicker',
    componentProps: {
      valueFormat: 'YYYY-MM-DD HH:mm:ss',
    },
    required: true,
  },
  {
    field: 'days',
    label: '会员天数',
    component: 'InputNumber',
    componentProps: {
      min: 1,
      max: 1200,
    },
    required: true,
  },
  {
    field: 'total',
    label: '生成总数',
    component: 'InputNumber',
    componentProps: {
      min: 1,
      max: 1000,
    },
    required: true,
  },
  {
    field: 'price',
    label: '实际销售金额',
    component: 'InputNumber',
    componentProps: {
      min: 0,
    },
    required: true,
  },
];

export const updateSchemas: FormSchema[] = [
  {
    label: '是否有效',
    field: 'is_effective',
    component: 'Select',
    componentProps: {
      options: [
        {
          label: '有效',
          value: '1',
        },
        {
          label: '无效',
          value: '2',
        },
      ],
    },
  },
  {
    label: '状态',
    field: 'status',
    component: 'Select',
    componentProps: {
      options: [
        {
          label: '未兑换',
          value: '1',
        },
        {
          label: '已兑换',
          value: '2',
        },
      ],
    },
  },
];
