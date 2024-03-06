import { BasicColumn, FormSchema } from '/@/components/Table';
import { h } from 'vue';
import { Tag } from 'ant-design-vue';
import Icon from '@/components/Icon/Icon.vue';

export const columns: BasicColumn[] = [
  {
    title: '菜单名称',
    dataIndex: 'name',
    align: 'left',
  },
  {
    title: '图标',
    dataIndex: 'icon',
    customRender: ({ record }) => {
      return h(Icon, { icon: record.icon });
    },
  },
  {
    title: '权限标识',
    dataIndex: 'code',
  },
  { title: '路由地址', dataIndex: 'route' },
  {
    title: '组件',
    dataIndex: 'component',
  },
  {
    title: '排序',
    dataIndex: 'sort',
  },
  {
    title: '是否菜单',
    dataIndex: 'is_hidden',
    customRender: ({ record }) => {
      const status = record.is_hidden;
      const enable = status === 2;
      const color = enable ? 'green' : 'red';
      const text = enable ? '是' : '否';
      return h(Tag, { color: color }, () => text);
    },
  },
  {
    title: '状态',
    dataIndex: 'status',
    customRender: ({ record }) => {
      const status = record.status;
      const enable = ~~status === 1;
      const color = enable ? 'green' : 'red';
      const text = enable ? '启用' : '停用';
      return h(Tag, { color: color }, () => text);
    },
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
  },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'menuName',
    label: '菜单名称',
    component: 'Input',
    colProps: { span: 8 },
  },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    componentProps: {
      options: [
        { label: '启用', value: '0' },
        { label: '停用', value: '1' },
      ],
    },
    colProps: { span: 8 },
  },
];

export const formSchema: FormSchema[] = [
  {
    field: 'parent_id',
    label: '上级菜单',
    component: 'TreeSelect',
    componentProps: {
      fieldNames: {
        label: 'label',
        key: 'id',
        value: 'value',
      },
      getPopupContainer: () => document.body,
    },
  },
  {
    field: 'name',
    label: '菜单名称',
    component: 'Input',
    required: true,
  },
  {
    field: 'type',
    label: '菜单类型',
    component: 'RadioGroup',
    defaultValue: 'M',
    required: true,
    componentProps: {
      options: [
        { label: '菜单', value: 'M' },
        { label: '按钮', value: 'B' },
        // { label: '外链', value: 'L' },
        // { label: 'iFrame', value: 'I' },
      ],
    },
  },
  {
    field: 'icon',
    label: '图标',
    component: 'IconPicker',
    required: true,
    ifShow: ({ values }) => {
      return values.type === 'M';
    },
  },
  {
    field: 'code',
    label: '权限标识',
    component: 'Input',
    required: true,
  },
  {
    field: 'route',
    label: '路由地址',
    component: 'Input',
    required: true,
    ifShow: ({ values }) => {
      return values.type === 'M';
    },
  },
  {
    field: 'component',
    label: '视图组件',
    component: 'Input',
    ifShow: ({ values }) => {
      return values.type === 'M';
    },
  },
  {
    field: 'sort',
    label: '排序',
    component: 'InputNumber',
    defaultValue: 1,
    required: true,
    ifShow: ({ values }) => {
      return values.type === 'M';
    },
  },
  {
    field: 'is_hidden',
    label: '隐藏',
    component: 'RadioGroup',
    defaultValue: 2,
    required: true,
    componentProps: {
      options: [
        { label: '否', value: 2 },
        { label: '是', value: 1 },
      ],
    },
    ifShow: ({ values }) => {
      return values.type === 'M';
    },
  },
  {
    field: 'status',
    label: '状态',
    component: 'RadioGroup',
    defaultValue: 1,
    required: true,
    componentProps: {
      options: [
        { label: '启用', value: 1 },
        { label: '禁用', value: 0 },
      ],
    },
  },
  {
    field: 'restful',
    label: '生成按钮',
    component: 'RadioGroup',
    defaultValue: 2,
    required: true,
    show: false,
    componentProps: {
      options: [
        { label: '否', value: 2 },
        { label: '是', value: 1 },
      ],
    },
    ifShow: ({ values }) => {
      return values.type === 'M';
    },
  },

  {
    field: 'remark',
    label: '备注',
    component: 'InputTextArea',
  },
];
