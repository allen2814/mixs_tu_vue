import { BasicColumn } from '@/components/Table';
import { h } from 'vue';
import { Badge, Tag } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'user',
    title: '用户',
  },
  {
    title: '签约次数',
    dataIndex: 'sign_count',
  },
  {
    title: '扣款次数',
    dataIndex: 'deduct_count',
  },
  {
    dataIndex: 'status',
    title: '签约状态',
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
    defaultHidden: true,
  },
  {
    dataIndex: 'valid_time',
    title: '下次扣款时间',
  },
  {
    dataIndex: 'agreement_no',
    title: '协议编号',
    defaultHidden: true,
  },
  {
    dataIndex: 'sign_scene',
    title: '签约场景',
    defaultHidden: true,
  },
  {
    title: '金额',
    dataIndex: 'price_amount',
    customRender: ({ value }) => {
      return '9.90';
    },
  },
  {
    dataIndex: 'sign_time',
    title: '签约时间',
  },
  {
    title: '最近扣款时间',
    dataIndex: 'updated_at',
  },
];

export const iosColumns: BasicColumn[] = [
  {
    dataIndex: 'user',
    title: '用户',
  },
  {
    title: '签约次数',
    dataIndex: 'sign_count',
  },
  {
    title: '扣款次数',
    dataIndex: 'deduct_count',
  },
  {
    title: '应用名称',
    dataIndex: 'app_name',
    defaultHidden: true,
  },
  {
    title: '交易ID',
    dataIndex: 'transaction_id',
    defaultHidden: true,
  },
  {
    title: '订阅ID',
    dataIndex: 'product_id',
    defaultHidden: true,
  },
  {
    title: '原始交易ID',
    dataIndex: 'original_transaction_id',
    defaultHidden: true,
  },
  {
    title: '签约状态',
    dataIndex: 'status',
    customRender: ({ value }) => {
      const text = {
        renewed: '正常',
        expired: '过期',
        cancelled: '退订',
      };
      const color = {
        renewed: '#38b48b',
        expired: '#e60033',
        cancelled: '#00a3af',
      };
      return h(Tag, { color: color[value] }, () => text[value]);
    },
  },
  {
    title: '自动续订状态',
    dataIndex: 'auto_renew_status',
    defaultHidden: true,
    customRender: ({ value }) => {
      const text = {
        active: '开启',
        inactive: '关闭',
      };
      const color = {
        active: '#38b48b',
        inactive: '#e60033',
      };
      return h(Badge, { color: color[value], text: text[value] });
    },
  },
  {
    title: '下次扣款时间',
    dataIndex: 'expires_date',
  },
  {
    title: '金额',
    dataIndex: 'price_amount',
    customRender: ({ value }) => {
      return (value / 100).toFixed(2);
    },
  },
  {
    title: '签约时间',
    dataIndex: 'original_purchase_date',
  },
  {
    title: '最近扣款时间',
    dataIndex: 'purchase_date',
  },
  {
    title: '自动续订是否开启',
    dataIndex: 'is_auto_renew_enabled',
    defaultHidden: true,
  },
  {
    title: '自动续订产品ID',
    dataIndex: 'auto_renew_product_id',
    defaultHidden: true,
  },
];
