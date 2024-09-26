import { BasicColumn } from '@/components/Table';
import { h } from 'vue';
import { Badge, Tag } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    title: '标题',
    dataIndex: 'title',
    ellipsis: false,
  },
  {
    title: '关键词',
    dataIndex: 'keywords',
  },
  {
    title: '作者',
    dataIndex: 'author',
    width: 150,
    customRender: ({ record }) => {
      return record.author?.nickname;
    },
  },
  {
    title: '封面图',
    dataIndex: 'cover_image',
    width: 120,
  },
  {
    title: '简介',
    dataIndex: 'summary',
  },
  {
    dataIndex: 'status',
    title: '状态',
    width: 80,
    customRender: ({ value }) => {
      const color = {
        '0': 'red',
        '1': 'green',
      };
      const text = {
        '0': '下架',
        '1': '发布',
      };
      return h(Tag, { color: color[value] }, () => text[value]);
    },
  },
  {
    title: 'VIP',
    dataIndex: 'is_vip',
    width: 80,
    customRender: ({ value }) => {
      const color = {
        '0': 'red',
        '1': 'green',
      };
      const text = {
        '0': '否',
        '1': '是',
      };
      return h(Badge, { color: color[value], text: text[value] });
    },
  },
  {
    title: '免费占比',
    dataIndex: 'free_length',
    width: 80,
    customRender: ({ value }) => {
      return Number(value).toFixed(0) + '%';
    },
  },
  {
    title: '热门',
    dataIndex: 'is_hot',
    width: 80,
    customRender: ({ value }) => {
      const color = {
        '0': 'red',
        '1': 'green',
      };
      const text = {
        '0': '否',
        '1': '是',
      };
      return h(Badge, { color: color[value], text: text[value] });
    },
  },
  {
    title: '排序',
    width: 150,
    dataIndex: 'sort_order',
    edit: true,
    editComponent: 'InputNumber',
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    width: 150,
  },
  {
    title: '更新时间',
    dataIndex: 'updated_at',
    defaultHidden: true,
    width: 150,
  },
];
