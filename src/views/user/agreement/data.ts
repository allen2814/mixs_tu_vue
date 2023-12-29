import { BasicColumn } from '@/components/Table';
import { h } from 'vue';
import { Tag } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'user_id',
    title: '用户ID',
  },
  {
    dataIndex: ['user', 'nickname'],
    title: '用户名称',
  },
  {
    dataIndex: 'valid_time',
    title: '生效时间',
  },
  {
    dataIndex: 'agreement_no',
    title: '协议编号',
  },
  {
    dataIndex: 'invalid_time',
    title: '失效时间',
  },
  {
    dataIndex: 'sign_time',
    title: '签约时间',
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
          : '未成功';
      return h(Tag, { color }, () => text);
    },
    filters: [
      {
        text: '暂存',
        value: 'TEMP',
      },
      {
        text: '正常',
        value: 'NORMAL',
      },
      {
        text: '暂停',
        value: 'STOP',
      },
      {
        text: '未成功',
        value: 'NULL',
      },
    ],
    filterMultiple: false,
  },
];
