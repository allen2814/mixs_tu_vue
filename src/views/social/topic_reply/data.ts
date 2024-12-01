import { BasicColumn } from '@/components/Table';
import { h } from 'vue';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'title',
    title: '标题',
  },
  {
    dataIndex: 'content',
    title: '内容',
  },
  {
    dataIndex: 'original_content',
    title: '原文',
  },
  {
    dataIndex: 'restore',
    title: '恢复',
  },
  {
    dataIndex: 'ip',
    title: 'ip地址',
  },
  {
    dataIndex: 'status',
    title: '状态',
    customRender: ({ record }) => {
      const type = { '0': '待审核', '-1': '审核未通过', '1': '审核通过' }[record?.status];
      return h('span', {}, type);
    },
  },
  {
    dataIndex: 'is_top',
    title: '置顶标识',
    customRender: ({ record }) => {
      const type = { '1': '是', '0': '否' }[record?.is_top];
      return h('span', {}, type);
    },
  },
];
