import { BasicColumn } from '@/components/Table';
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';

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
    dataIndex: 'duration',
    title: '包月时长/天',
    customRender: ({ value }) => {
      if (value) {
        dayjs.extend(duration);
        return dayjs.duration(value * 1000).asDays();
      }
    },
  },
  {
    dataIndex: 'startdate',
    title: '包月开始时间',
    customRender: ({ value }) => {
      if (value) {
        return dayjs.unix(value).format('YYYY-MM-DD HH:mm:ss');
      }
    },
  },
  {
    dataIndex: 'enddate',
    title: '包月截止时间',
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
];
