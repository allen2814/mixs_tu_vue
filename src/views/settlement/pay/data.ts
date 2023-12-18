import { BasicColumn } from '@/components/Table';
import dayjs from 'dayjs';
import { h } from 'vue';
import { Tag } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'user_id',
    title: '用户',
  },
  {
    dataIndex: 'pay_period',
    title: '支付周期',
  },
  {
    dataIndex: 'pre_fax_payable_money',
    title: '税前金额',
  },
  {
    dataIndex: 'payable_money',
    title: '打款金额',
  },
  {
    dataIndex: 'tax_money',
    title: '个税金额',
  },
  {
    dataIndex: 'pay_type',
    title: '支付方式',
    customRender: ({ value }) => {
      const color = value === 1 ? '#c7dc68' : value === 2 ? '#bc763c' : '#38b48b';
      const text = value === 1 ? '银行转账' : value === 2 ? '微信支付' : '现金支付';
      return h(Tag, { color }, () => text);
    },
  },
  {
    dataIndex: 'bank_account',
    title: '银行账号',
  },
  {
    dataIndex: 'bank_account_name',
    title: '户名',
  },
  {
    dataIndex: 'bank_name',
    title: '银行名称',
  },
  {
    dataIndex: 'pay_status',
    title: '支付状态',
    customRender: ({ value }) => {
      const color = value === 0 ? '#ec6800' : value === 1 ? '#3eb370' : '#e2041b';
      const text = value === 0 ? '待支付' : value === 1 ? '已支付' : '支付失败';
      return h(Tag, { color }, () => text);
    },
  },
  {
    dataIndex: 'pay_time',
    title: '支付时间',
    customRender: ({ value }) => {
      if (value) {
        return dayjs.unix(value).format('YYYY-MM-DD HH:mm:ss');
      }
    },
  },
  {
    dataIndex: 'remark',
    title: '备注',
  },
  {
    dataIndex: 'created_at',
    title: '添加时间',
    customRender: ({ value }) => {
      if (value) {
        return dayjs.unix(value).format('YYYY-MM-DD HH:mm:ss');
      }
    },
  },
];
