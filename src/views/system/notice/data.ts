import { BasicColumn, FormSchema } from '@/components/Table';
import { h } from 'vue';
import { Tag } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'type',
    title: '类型',
    width: 150,
    customRender: ({ record }) => {
      const type = record.type === 1;
      const title = type ? '通知' : '公告';
      const color = type ? '#bc763c' : '#b8d200';
      return h(Tag, { color: color }, () => title);
    },
  },
  {
    dataIndex: 'title',
    title: '标题',
  },
  {
    dataIndex: 'remark',
    title: '备注',
  },
  {
    dataIndex: 'created_at',
    title: '创建时间',
    width: 180,
  },
];

export const schemas: FormSchema[] = [
  {
    field: 'type',
    label: '类型',
    component: 'RadioGroup',
    required: true,
    defaultValue: 1,
    componentProps: {
      options: [
        {
          label: '通知',
          value: 1,
        },
        {
          label: '公告',
          value: 2,
        },
      ],
    },
  },
  {
    field: 'title',
    label: '标题',
    component: 'Input',
    required: true,
  },
  {
    field: 'content',
    label: '内容',
    required: true,
    slot: 'content',
  },
  {
    field: 'remark',
    label: '备注',
    component: 'InputTextArea',
  },
];
