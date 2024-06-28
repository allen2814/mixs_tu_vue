import { BasicColumn } from '@/components/Table';
import { h } from 'vue';
import { Tag } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'user',
    title: '用户',
    width: 120,
  },
  {
    dataIndex: 'external_logon_id',
    title: '商户登录号',
    width: 150,
  },
  {
    dataIndex: 'alipay_user_id',
    title: '支付宝用户ID',
    defaultHidden: true,
  },
  {
    dataIndex: 'personal_product_code',
    title: '协议产品码',
    defaultHidden: true,
  },
  {
    dataIndex: 'external_agreement_no',
    title: '商户签约号',
  },
  {
    dataIndex: 'valid_time',
    title: '生效时间',
    width: 180,
  },
  {
    dataIndex: 'agreement_no',
    title: '协议编号',
  },
  {
    dataIndex: 'sign_scene',
    title: '签约场景',
  },
  {
    dataIndex: 'sign_time',
    title: '签约时间',
    width: 180,
  },
  {
    dataIndex: 'status',
    title: '签约状态',
    width: 150,
    customRender: ({ value }) => {
      const color =
        value === 'TEMP'
          ? '#fcc800'
          : value === 'NORMAL'
            ? '#38b48b'
            : value === 'STOP'
              ? '#e60033'
              : '#00a3af';
      const text =
        value === 'TEMP'
          ? '暂存(未生效过)'
          : value === 'NORMAL'
            ? '正常'
            : value === 'STOP'
              ? '暂停'
              : '已签约';
      return h(Tag, { color }, () => text);
    },
    filters: [
      {
        text: '暂存',
        value: 'TEMP',
      },
      {
        text: '暂停',
        value: 'STOP',
      },
      {
        text: '已签约',
        value: 'NORMAL',
      },
    ],
    filterMultiple: false,
    defaultFilteredValue: ['NORMAL'],
  },
];
