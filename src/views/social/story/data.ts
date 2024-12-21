import { BasicColumn, FormSchema } from '@/components/Table';
import { h } from 'vue';
import { Badge, Tag } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    title: '书名',
    dataIndex: 'title',
    ellipsis: false,
  },
  {
    title: '推荐标语',
    dataIndex: 'recommend_title',
    ellipsis: false,
  },
  {
    title: '关键词',
    dataIndex: 'keywords',
  },
  {
    title: '作者',
    dataIndex: 'author',
    width: 130,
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
    title: '来源',
    dataIndex: 'source',
    customRender: ({ record }) => {
      if (!record.source) return '';
      return record.source?.name;
    },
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
    title: '抢先',
    dataIndex: 'ahead',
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
    width: 120,
    dataIndex: 'sort_order',
    edit: true,
    editComponent: 'InputNumber',
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    width: 150,
    defaultHidden: true,
  },
  {
    title: '更新时间',
    dataIndex: 'updated_at',
    defaultHidden: true,
    width: 150,
  },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'search_key',
    label: '书名',
    component: 'Input',
  },
  {
    field: 'author_name',
    label: '作者',
    component: 'Input',
  },
  {
    field: 'is_vip',
    label: 'VIP',
    component: 'Select',
    componentProps: {
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
    },
  },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    componentProps: {
      options: [
        { label: '发布', value: 1 },
        { label: '下架', value: 0 },
      ],
    },
  },
  {
    field: 'is_hot',
    label: '热门',
    component: 'Select',
    componentProps: {
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
    },
  },
  {
    field: 'ahead',
    label: '抢先',
    component: 'Select',
    componentProps: {
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
    },
  },
];
