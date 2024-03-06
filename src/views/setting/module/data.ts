import { BasicColumn, FormSchema } from '@/components/Table';
import { h } from 'vue';
import { Tag } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    title: '模块名称',
    dataIndex: 'label',
  },
  {
    title: '模块标识',
    dataIndex: 'name',
  },
  {
    title: '模块描述',
    dataIndex: 'description',
  },
  {
    title: '版本号',
    dataIndex: 'version',
  },
  {
    title: '状态',
    dataIndex: 'enabled',
    customRender: ({ value }) => {
      const color = value ? 'green' : 'pink';
      const texts = value ? '启用' : '禁用';
      return h(Tag, { color: color }, () => texts);
    },
  },
];

export const schemas: FormSchema[] = [
  {
    field: 'label',
    label: '模块名称',
    component: 'Input',
    required: true,
  },
  {
    field: 'name',
    label: '模块标识',
    component: 'Input',
    required: true,
    rules: [
      {
        validator: async (rule, value) => {
          if (!/^[A-Za-z]{2,}$/g.test(value)) {
            return Promise.reject('模块必须是2位以上的英文');
          }
          return Promise.resolve();
        },
      },
    ],
  },
  {
    field: 'version',
    label: '版本号',
    component: 'Input',
    required: true,
    rules: [
      {
        validator: async (rule, value) => {
          if (!/^[0-9\.]{3,}$/g.test(value)) {
            return Promise.reject('版本号必须包含数字和小数点');
          }
          return Promise.resolve();
        },
      },
    ],
  },
  {
    field: 'description',
    label: '描述',
    component: 'InputTextArea',
    required: true,
  },
];
