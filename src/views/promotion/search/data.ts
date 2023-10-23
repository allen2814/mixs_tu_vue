import { BasicColumn } from '@/components/Table';
import { h } from 'vue';
import { Tag } from 'ant-design-vue';

export const tableColumns: BasicColumn[] = [
  {
    title: '关键词',
    dataIndex: ['keyword', 'keyword'],
    ellipsis: false,
  },
  {
    title: '充值用户',
    dataIndex: ['user', 'nickname'],
  },
  {
    title: '充值状态',
    dataIndex: 'pay_status',
    customRender: ({ value }) => {
      const enable = value === 1;
      const color = enable ? 'green' : 'error';
      const texts = enable ? '已支付' : '未支付';
      return h(Tag, { color: color }, () => texts);
    },
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
  },
  {
    title: '更新时间',
    dataIndex: 'updated_at',
  },
];
