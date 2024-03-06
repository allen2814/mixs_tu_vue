import { BasicColumn, FormSchema } from '@/components/Table';
import { h } from 'vue';
import { Badge } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    title: '岗位名称',
    dataIndex: 'name',
  },
  {
    title: '岗位标识',
    dataIndex: 'code',
  },
  {
    title: '排序',
    dataIndex: 'sort',
  },
  {
    title: '状态',
    dataIndex: 'status',
    customRender: ({ value }) => {
      const color = value === 1 ? 'green' : 'pink';
      const text = value === 1 ? '启用' : '禁用';
      return h(Badge, { color, text });
    },
  },
  {
    title: '备注',
    dataIndex: 'remark',
    defaultHidden: true,
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
  },
];

export const formSchema: FormSchema[] = [
  {
    field: 'name',
    label: '岗位名称',
    component: 'Input',
    required: true,
  },
  {
    field: 'code',
    label: '岗位标识',
    component: 'Input',
    required: true,
  },
  {
    field: 'sort',
    label: '排序',
    component: 'InputNumber',
    defaultValue: 1,
    required: true,
  },
  {
    field: 'status',
    label: '状态',
    component: 'RadioGroup',
    defaultValue: 1,
    componentProps: {
      options: [
        { label: '正常', value: 1 },
        { label: '停用', value: 2 },
      ],
    },
  },
  {
    field: 'remark',
    label: '备注',
    component: 'InputTextArea',
  },
];
