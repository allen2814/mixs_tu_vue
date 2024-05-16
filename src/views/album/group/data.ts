import { BasicColumn, FormSchema } from '@/components/Table';
import { uploadImgApi } from '@/api/sys/upload';
import { h } from 'vue';
import { Image } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    title: '团体名',
    dataIndex: 'name',
    width: 250,
  },
  {
    title: '简介',
    dataIndex: 'intro',
    ellipsis: false,
  },
  {
    title: '封面',
    dataIndex: 'cover',
    width: 180,
    customRender: ({ value }) => {
      return h(Image, {
        src: value,
        height: 90,
        previewMask: value,
        fallback: 'https://rabbit-u.oss-cn-hangzhou.aliyuncs.com/common/empty.png',
      });
    },
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    width: 180,
  },
];

export const schemas: FormSchema[] = [
  {
    field: 'name',
    label: '团体名',
    component: 'Input',
    required: true,
  },
  {
    field: 'intro',
    label: '简介',
    component: 'InputTextArea',
    required: true,
    componentProps: {
      maxlength: 300,
      showCount: true,
      autoSize: { minRows: 4, maxRows: 6 },
    },
  },
  {
    field: 'cover',
    label: '封面',
    component: 'ImageUpload',
    required: true,
    componentProps: {
      api: uploadImgApi,
      uploadParams: {
        storage_mode: 2,
      },
      name: 'image',
      maxSize: 5,
      maxNumber: 1,
      multiple: false,
    },
  },
];
