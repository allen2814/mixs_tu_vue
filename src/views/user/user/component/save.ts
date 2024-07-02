import { FormSchema } from '@/components/Form';

export const schemas: FormSchema[] = [
  {
    label: '昵称',
    field: 'nickname',
    component: 'Input',
    required: true,
    componentProps: {
      placeholder: '请输入昵称',
    },
    rules: [
      //限制长度
      {
        max: 30,
        message: '昵称长度不能超过30个字符',
        trigger: 'change',
      },
    ],
  },
  {
    label: '手机号',
    field: 'mobile',
    component: 'InputNumber',
    componentProps: {
      placeholder: '请输入手机号',
    },
    rules: [
      {
        pattern: /^1[3456789]\d{9}$/,
        message: '请输入正确的手机号',
      },
    ],
  },
  {
    field: 'sign',
    label: '签名',
    component: 'InputTextArea',
    componentProps: {
      placeholder: '请输入签名',
      autosize: { minRows: 4, maxRows: 6 },
    },
  },
];
