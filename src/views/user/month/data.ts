import { BasicColumn } from '@/components/Table';
import dayjs from 'dayjs';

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
];
