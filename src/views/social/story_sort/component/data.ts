import { FormSchema } from '@/components/Form';

export const schemas: FormSchema[] = [
  {
    field: 'parent_id',
    label: '上级分类',
    component: 'TreeSelect',
    componentProps: {
      fieldNames: {
        label: 'name',
        value: 'id',
      },
    },
  },
  {
    field: 'name',
    label: '名称',
    component: 'Input',
    required: true,
  },
  {
    field: 'sort_order',
    label: '排序',
    component: 'InputNumber',
    required: true,
    defaultValue: 1,
    componentProps: {
      min: 0,
      max: 100,
    },
  },
  {
    field: 'intro',
    label: '简介',
    component: 'InputTextArea',
    componentProps: {
      placeholder: '请输入分类简介',
      maxlength: 15,
      showCount: true,
    },
  },
];
