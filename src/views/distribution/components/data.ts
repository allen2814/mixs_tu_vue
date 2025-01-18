import { BasicColumn, FormSchema } from '@/components/Table';
import { Tag } from 'ant-design-vue';
import { h } from 'vue';

export const columns: BasicColumn[] = [
  {
    title: 'ID',
    dataIndex: 'id',
  },
  {
    title: '别名词',
    dataIndex: 'alias_name',
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
  },
  {
    title: '是否使用',
    dataIndex: 'is_use',
    customRender: ({ record }) => {
      return h(
        Tag,
        {
          color: record.is_use === 1 ? '#dde3e9' : 'success',
        },
        () => (record.is_use === 1 ? '已使用' : '未使用'),
      );
    },
  },
];

export const schemas: FormSchema[] = [
  {
    field: 'product_id',
    label: '剧集名称',
    slot: 'product_id',
  },
  {
    field: 'alias_name',
    label: '别名词',
    component: 'Input',
    required: true,
  },
];

export const searchSchemas: FormSchema[] = [
  {
    field: 'alias_name',
    label: '别名词',
    component: 'Input',
  },
];
