import { FormSchema } from '@/components/Form';
import { uploadImgApi } from '@/api/sys/upload';

export const schemas: FormSchema[] = [
  {
    field: 'position_id',
    label: '位置',
    component: 'Select',
    required: true,
    defaultValue: 1,
    componentProps: {
      options: [
        {
          label: '首页活动位',
          value: 1,
        },
      ],
    },
  },
  {
    field: 'link_type',
    label: '链接类型',
    component: 'Select',
    required: true,
    defaultValue: 2,
    componentProps: {
      options: [
        {
          label: '站内',
          value: 1,
          disabled: true,
        },
        {
          label: '站外',
          value: 2,
        },
      ],
    },
  },
  {
    field: 'sort_order',
    label: '排序',
    component: 'InputNumber',
    required: true,
    defaultValue: 1,
  },
  {
    field: 'status',
    label: '状态',
    component: 'RadioGroup',
    defaultValue: 1,
    required: true,
    componentProps: {
      options: [
        {
          label: '启用',
          value: 1,
        },
        {
          label: '禁用',
          value: 0,
        },
      ],
    },
  },
  {
    field: 'link_url',
    label: '链接地址',
    component: 'Input',
    required: true,
    ifShow: ({ values }) => {
      return values.link_type === 2;
    },
    rules: [
      {
        required: true,
        trigger: 'blur',
        validator: (_, value) => {
          if (!value) {
            return Promise.reject(new Error('请输入链接地址'));
          }
          if (!/^(http|https):\/\/[^ "]+$/.test(value)) {
            return Promise.reject(new Error('请输入正确的链接地址'));
          }
          return Promise.resolve();
        },
      },
    ],
    colProps: {
      span: 24,
    },
  },
  {
    field: 'title',
    label: '标题',
    component: 'Input',
    colProps: {
      span: 24,
    },
  },
  {
    field: 'image',
    label: '图片',
    required: true,
    component: 'ImageUpload',
    componentProps: {
      api: uploadImgApi,
      uploadParams: {
        storage_mode: 2,
      },
      name: 'image',
      maxSize: 5,
      maxNumber: 1,
      multiple: false,
      accept: ['jpg', 'png'],
      width: 100,
      showBtn: false,
    },
    colProps: {
      span: 24,
    },
  },
  {
    required: true,
    field: 'time',
    label: '有效时间',
    component: 'RangePicker',
    componentProps: {
      showTime: true,
    },
    colProps: {
      span: 24,
    },
  },
];
