import { BasicColumn } from '/@/components/Table';
import { h } from 'vue';
import { Tag } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    title: 'ID',
    dataIndex: 'articleid',
  },
  {
    title: '书名',
    dataIndex: 'articlename',
  },
  {
    title: '封面图',
    dataIndex: 'cover',
  },
  {
    title: '创作者',
    dataIndex: ['author', 'nickname'],
  },
  {
    title: '状态',
    dataIndex: 'fullflag',
    customRender: ({ value }) => {
      const enable = value === 2;
      const color = enable ? 'green' : 'pink';
      const texts = enable ? '完结' : '连载';
      return h(Tag, { color: color }, () => texts);
    },
  },
  {
    title: '分类',
    dataIndex: ['sort', 'name'],
  },
  {
    title: '章节类型',
    dataIndex: 'type',
  },
];
