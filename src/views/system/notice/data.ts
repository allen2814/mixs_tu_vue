import { BasicColumn, FormSchema } from '@/components/Table';
import { h } from 'vue';
import { Tag } from 'ant-design-vue';
import { platformUserList } from '@/api/sys/notice';

export const platform_type = [
  {
    label: '兔U后台系统',
    value: 1,
  },
  {
    label: '创作者',
    value: 2,
  },
  {
    label: '分销商',
    value: 3,
  },
  {
    label: '用户',
    value: 4,
  },
];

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
    dataIndex: 'platform',
    title: '接收平台',
    customRender: ({ record }) =>
      platform_type.find((item) => item.value === record.platform_type)?.label,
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
    field: 'platform_type',
    label: '接收平台',
    component: 'Select',
    componentProps: {
      options: platform_type,
    },
    required: true,
  },
  {
    field: 'all_user',
    label: '是否全部用户',
    component: 'RadioGroup',
    required: true,
    defaultValue: 0,
    componentProps: {
      options: [
        {
          label: '全部用户',
          value: 0,
        },
        {
          label: '部分用户',
          value: 1,
        },
      ],
    },
  },
  {
    field: 'users',
    label: '接收者',
    component: 'ApiSelect',
    componentProps: ({ formModel }) => {
      if (!formModel.platform_type || !formModel.all_user) {
        return {
          options: [],
        };
      }
      return {
        immediate: false,
        api: platformUserList,
        labelField: 'name',
        valueField: 'id',
        params: { platform_type: formModel.platform_type },
        mode: 'multiple',
      };
    },
    required: true,
    ifShow: ({ values }) => !!values?.all_user,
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
