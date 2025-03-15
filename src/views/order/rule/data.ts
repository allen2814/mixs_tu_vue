import { BasicColumn } from '@/components/Table';
import { h } from 'vue';
import { Badge, Tag } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    title: '客户端',
    dataIndex: 'category_id',
    customRender: ({ value }) => {
      const text = value === 1 ? 'Android' : 'IOS';
      const color = value === 1 ? 'green' : 'blue';
      return h(Tag, { color: color }, () => text);
    },
    width: 120,
  },
  {
    title: '类型',
    dataIndex: 'type_id',
    filters: [
      {
        text: '充值',
        value: '1',
      },
      {
        text: '包月',
        value: '2',
      },
      {
        text: '连续包月',
        value: '3',
      },
      {
        text: '包年',
        value: '4',
      },
      {
        text: '天',
        value: '5',
      },
    ],
    filterMultiple: true,
  },
  {
    dataIndex: 'name',
    title: '名称',
    width: 200,
  },
  {
    dataIndex: 'status',
    title: '状态',
    customRender: ({ value }) => {
      const text = value === 1 ? '正常' : '禁用';
      const color = value === 1 ? 'green' : 'red';
      return h(Badge, { color, text });
    },
    width: 80,
  },
  {
    dataIndex: 'description',
    title: '描述',
    width: 200,
  },
  {
    dataIndex: 'sort_order',
    title: '排序',
    width: 100,
  },
  {
    dataIndex: 'money',
    title: '价格',
    width: 140,
    customRender: ({ value, record }) => {
      return h('div', {}, [
        h('div', {}, `原价:${value / 100}元`),
        record.is_activity ? h('div', {}, `活动价:${record.activity_money / 100}元`) : null,
      ]);
    },
  },
  {
    dataIndex: 'desc_1',
    title: '描述1',
    width: 200,
  },
  {
    dataIndex: 'desc_2',
    title: '描述2',
    width: 200,
  },
  {
    dataIndex: 'desc_3',
    title: '描述3',
    width: 200,
    defaultHidden: true,
  },
  {
    dataIndex: 'is_svip',
    title: '是否SVIP',
    width: 100,
    fixed: 'right',
    customRender: ({ value }) => {
      const color = value === 1 ? 'green' : 'red';
      const texts = value === 1 ? '是' : '否';
      return h(Tag, { color: color }, () => texts);
    },
  },
];
