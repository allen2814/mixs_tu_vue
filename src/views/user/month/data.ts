import { BasicColumn } from '@/components/Table';
import dayjs from 'dayjs';
import { h } from 'vue';
import { Tag } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'userid',
    title: '用户ID',
  },
  {
    dataIndex: ['user', 'nickname'],
    title: '用户',
  },
  {
    dataIndex: 'buytime',
    title: '购买时间',
    customRender: ({ value }) => {
      if (value) {
        return dayjs.unix(value).format('YYYY-MM-DD HH:mm:ss');
      }
    },
  },
  {
    dataIndex: 'startdate',
    title: '开始时间',
    customRender: ({ value }) => {
      if (value) {
        return dayjs.unix(value).format('YYYY-MM-DD HH:mm:ss');
      }
    },
  },
  {
    dataIndex: 'enddate',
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
      const color = value === 31 ? '#b8d200' : '#d3a243';
      const text = value === 31 ? '连续包月' : '普通包月';
      return h(Tag, { color }, () => text);
    },
    filters: [
      {
        text: '连续包月',
        value: '31',
      },
      {
        text: '普通包月',
        value: '30',
      },
    ],
    filterMultiple: false,
  },
];
