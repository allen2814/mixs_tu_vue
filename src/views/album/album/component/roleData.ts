import { BasicColumn, FormSchema } from '@/components/Table';
import { h } from 'vue';
import { Tag } from 'ant-design-vue';
import { uploadImgApi } from '@/api/sys/upload';

export const roleColumns: BasicColumn[] = [
  {
    title: '角色名称',
    dataIndex: 'name',
  },
  {
    title: '角色头像',
    dataIndex: 'avatar',
  },
  {
    title: '允许投喂',
    dataIndex: 'is_feeding',
    width: 100,
    customRender: ({ record }) => {
      const color = {
        1: 'success',
        0: 'error',
      };
      const text = {
        1: '是',
        0: '否',
      };
      return h(Tag, { color: color[record.is_feeding] }, () => text[record.is_feeding]);
    },
  },
  {
    title: '排序',
    width: 100,
    dataIndex: 'sort_order',
  },
  {
    title: '创建时间',
    width: 150,
    dataIndex: 'created_at',
  },
];

export const schemas: FormSchema[] = [
  {
    field: 'avatar',
    label: '角色头像',
    component: 'CropperAvatar',
    required: true,
    componentProps: {
      accept: ['png', 'jpg', 'jpeg'],
      uploadParams: {
        storage_mode: 2,
      },
      uploadApi: uploadImgApi,
      name: 'image',
      width: 100,
      maxSize: 5,
      maxNumber: 1,
      multiple: false,
      showBtn: false,
    },
  },
  {
    field: 'name',
    label: '角色名称',
    component: 'Input',
    required: true,
  },
  {
    field: 'sort_order',
    label: '排序',
    component: 'InputNumber',
    helpMessage: '数值越小越靠前',
    required: true,
  },
  {
    field: 'is_feeding',
    label: '允许投喂',
    component: 'RadioGroup',
    defaultValue: 1,
    componentProps: {
      options: [
        {
          label: '是',
          value: 1,
        },
        {
          label: '否',
          value: 0,
        },
      ],
    },
  },
];
