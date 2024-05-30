import { BasicColumn } from '@/components/Table';
import dayjs from 'dayjs';
import { h } from 'vue';
import { Tag } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'user_id',
    title: '用户ID',
  },
  {
    dataIndex: 'created_at',
    title: '购买时间',
  },
  {
    dataIndex: 'start_date',
    title: '开始时间',
    customRender: ({ value }) => {
      if (value) {
        return dayjs.unix(value).format('YYYY-MM-DD HH:mm:ss');
      }
    },
  },
  {
    dataIndex: 'end_date',
    title: '结束时间',
    customRender: ({ value }) => {
      if (value) {
        return dayjs.unix(value).format('YYYY-MM-DD HH:mm:ss');
      }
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
