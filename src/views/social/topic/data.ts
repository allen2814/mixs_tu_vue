import { BasicColumn } from '@/components/Table';
import { h } from 'vue';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'title',
    title: '标题',
    width: 150,
  },
  {
    title: '封面图',
    dataIndex: 'photo',
    width: 100,
  },
  {
    dataIndex: 'content',
    title: '内容',
  },
  {
    dataIndex: 'type_id',
    title: '话题类型',
    width: 80,
    customRender: ({ record }) => {
      const type = { '1': '纯故事', '2': '纯剧集', '3': '纯笔记', '4': '带绑定的笔记' }[
        record?.type_id
      ];
      return h('span', {}, type);
    },
  },
  {
    dataIndex: 'status',
    title: '状态',
    width: 100,
    customRender: ({ record }) => {
      const type = { '0': '待审核', '-1': '审核未通过', '1': '审核通过' }[record?.status];
      return h('span', {}, type);
    },
  },
  {
    dataIndex: 'is_hot',
    title: '是否热门',
    width: 100,
    customRender: ({ record }) => {
      const type = { '1': '热门', '0': '普通' }[record?.is_hot];
      return h('span', {}, type);
    },
  },
  {
    dataIndex: 'sort_order',
    title: '排序',
    width: 60,
  },
  {
    dataIndex: 'tags',
    title: '标签',
    width: 200,
  },
  {
    dataIndex: 'is_draft',
    title: '是否草稿',
    width: 100,
    customRender: ({ record }) => {
      const type = { '0': '否', '1': '是' }[record?.is_draft];
      return h('span', {}, type);
    },
  },
  {
    dataIndex: 'created_at',
    title: '发表时间',
    width: 150,
  },
  {
    dataIndex: 'update_at',
    title: '更新时间',
    width: 120,
    defaultHidden: true,
  },
];
