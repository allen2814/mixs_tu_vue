import { BasicColumn } from '@/components/Table';
import dayjs from 'dayjs';
import { h } from 'vue';

export const columns: BasicColumn[] = [
  {
    title: '剧集ID',
    dataIndex: 'type_id',
  },
  {
    title: '剧集名称',
    dataIndex: 'name',
  },
  {
    title: '签约方式',
    dataIndex: 'sign_type',
  },
  {
    title: '来源',
    dataIndex: 'copyright_source',
  },
  {
    title: '剩余时间',
    dataIndex: 'days',
  },
  {
    title: '起止时间',
    dataIndex: 'start_date',
    customRender: ({ record }) => {
      const { start_time, end_time } = record;
      if (!start_time || !end_time) return h('div', {}, '');
      const start = dayjs(start_time).format('YYYY-MM-DD');
      const end = dayjs(end_time).format('YYYY-MM-DD');
      return h('div', {}, `${start} ~ ${end}`);
    },
  },
];
