import { BasicColumn, FormSchema } from '@/components/Table';
import { h } from 'vue';
import { Image } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    title: '专辑名称',
    dataIndex: 'name',
    width: '16%',
  },
  {
    title: '封面',
    dataIndex: 'img',
    width: '16%',
    customRender: ({ value }) => {
      return h(Image, {
        src: value,
        height: 60,
        width: 60,
        fallback: 'https://rabbit-u.oss-cn-hangzhou.aliyuncs.com/common/empty.png',
      });
    },
  },
  {
    title: '简介',
    dataIndex: 'intro',
    width: '40%',
    ellipsis: false,
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    width: '16%',
  },
  {
    title: '发布时间',
    dataIndex: 'published_at',
    width: '16%',
  },
];

export const schemas: FormSchema[] = [
  {
    field: 'img',
    label: '封面',
    component: 'ImageUpload',
    required: true,
    componentProps: {
      uploadParams: {
        storage_mode: 2,
      },
      path: '/music/cover/',
      direct: true,
      whSize: {
        width: 1440,
        height: 1440,
      },
      accept: ['jpg', 'png', 'webp'],
      name: 'img',
      maxSize: 5,
      maxNumber: 1,
      multiple: false,
    },
  },
  {
    field: 'published_at',
    label: '发布日期',
    component: 'DatePicker',
    componentProps: {
      valueFormat: 'YYYY-MM-DD HH:mm:ss',
      showTime: true,
    },
    required: true,
  },
  {
    field: 'name',
    label: '专辑名称',
    component: 'Input',
    required: true,
  },
  {
    field: 'intro',
    label: '简介',
    component: 'InputTextArea',
    required: true,
    componentProps: {
      showCount: true,
      maxlength: 300,
      autoSize: { minRows: 3, maxRows: 5 },
    },
  },
];
