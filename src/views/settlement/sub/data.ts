import { BasicColumn } from '@/components/Table';
import dayjs from 'dayjs';
import { h } from 'vue';
import { Tag } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'userid',
    title: '用户ID',
    defaultHidden: true,
  },
  {
    dataIndex: ['user', 'nickname'],
    title: '用户',
  },
  {
    dataIndex: 'articleid',
    title: '作品ID',
    defaultHidden: true,
  },
  {
    dataIndex: ['novel', 'articlename'],
    title: '作品',
  },
  {
    dataIndex: ['chapter', 'name'],
    title: '章节',
  },
  {
    dataIndex: 'selltype',
    title: '类型',
    customRender: ({ value }) => {
      const color = value === 1 ? '#c7dc68' : value === 2 ? '#bc763c' : '#38b48b';
      const text = value === 1 ? '单章' : value === 2 ? '全本' : '包月';
      return h(Tag, { color }, () => text);
    },
  },
  {
    dataIndex: 'egold',
    title: 'FM币',
  },
  {
    dataIndex: 'esilver',
    title: '代金券',
  },
  {
    dataIndex: 'money',
    title: '金额',
  },
  {
    dataIndex: 'remark',
    title: '备注',
    defaultHidden: true,
  },
  {
    dataIndex: 'logtime',
    title: '订阅时间',
    customRender: ({ value }) => {
      if (value) {
        return dayjs.unix(value).format('YYYY-MM-DD HH:mm:ss');
      }
    },
  },
];
