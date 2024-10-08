import { BasicColumn } from '@/components/Table';
import { h } from 'vue';
import { Tag } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    title: '标题',
    dataIndex: 'title',
    width: 250,
    ellipsis: false,
  },
  {
    title: '内容',
    dataIndex: 'message_content',
    ellipsis: false,
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 80,
    customRender: ({ value }) => {
      const color = {
        0: '#cd5e3c',
        1: '#38b48b',
        8: '#dccb18',
        3: '#e60033',
      };
      const text = {
        0: '草稿',
        1: '已发送',
        8: '定时发送',
        3: '发送失败',
      };
      return h(Tag, { color: color[value] }, () => text[value]);
    },
  },
  {
    title: '发送人数',
    dataIndex: 'view_count',
    width: 80,
  },
  {
    title: '送达人数',
    dataIndex: 'receiver_count',
    width: 80,
  },
  {
    title: '点击人数',
    dataIndex: 'click_count',
    width: 80,
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    width: 150,
  },
  {
    title: '更新时间',
    dataIndex: 'updated_at',
    width: 150,
    defaultHidden: true,
  },
];
