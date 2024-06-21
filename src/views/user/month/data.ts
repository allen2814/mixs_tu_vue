import { BasicColumn } from '@/components/Table';
import dayjs from 'dayjs';
import { h } from 'vue';
import { Tag } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'user_info',
    title: '用户信息',
  },
  {
    dataIndex: 'created_at',
    title: '购买时间',
    sorter: true,
    defaultSortOrder: 'descend',
  },
  {
    dataIndex: 'start_date',
    title: '开始时间',
    defaultHidden: true,
    customRender: ({ value }) => {
      if (value) {
        return dayjs.unix(value).format('YYYY-MM-DD HH:mm:ss');
      }
    },
  },
  {
    dataIndex: 'end_date',
    title: '到期时间',
    sorter: true,
    customRender: ({ value }) => {
      if (value) {
        return dayjs.unix(value).format('YYYY-MM-DD HH:mm:ss');
      }
    },
  },
  {
    dataIndex: 'month_time',
    title: '剩余天数',
    customRender: ({ value }) => {
      return value + '天';
    },
  },
  {
    dataIndex: 'type',
    title: '包月类型',
    customRender: ({ value }) => {
      const color = value === 2 ? '#b8d200' : '#d3a243';
      const text = value === 2 ? '连续包月' : '普通包月';
      return h(Tag, { color }, () => text);
    },
  },
  {
    dataIndex: 'updated_at',
    title: '更新时间',
  },
];
