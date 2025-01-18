import { BasicColumn, FormSchema } from '@/components/Table';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'user_info',
    title: '反馈用户',
    width: 210,
    slots: { customRender: 'userInfoRender' },
  },
  {
    dataIndex: 'contact',
    title: '联系方式',
    width: 200,
  },
  {
    dataIndex: 'content',
    title: '反馈内容',
    ellipsis: false,
  },
  {
    dataIndex: 'reply',
    title: '回复内容',
    ellipsis: false,
    slots: { customRender: 'replyRender' },
  },
  {
    dataIndex: 'img_url',
    title: '图片',
    width: 180,
    slots: { customRender: 'imgUrlRender' },
  },
  {
    dataIndex: 'created_at',
    title: '反馈时间',
    width: 180,
  },
];
export const schemas: FormSchema[] = [
  {
    field: 'content',
    label: '回复内容',
    component: 'InputTextArea',
    required: true,
    componentProps: {
      showCount: true,
      maxlength: 500,
      autoSize: { minRows: 3, maxRows: 20 },
    },
  },
];
