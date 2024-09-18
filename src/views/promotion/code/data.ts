import { BasicColumn, FormSchema } from '@/components/Table';
import dayjs from 'dayjs';
import { Badge, Tag } from 'ant-design-vue';
import { h } from 'vue';
import { isNumber } from '@/utils/is';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'name',
    title: '名称',
  },
  {
    dataIndex: 'money',
    title: '面值',
    width: 120,
    customRender: ({ value }) => {
      return value / 100 + '元';
    },
  },
  {
    dataIndex: 'exchage_code',
    title: '兑换码',
  },
  {
    dataIndex: 'end_time',
    title: '有效期',
    customRender: ({ value }) => {
      if (isNumber(value)) {
        return dayjs.unix(value).format('YYYY-MM-DD HH:mm:ss');
      }
      return value;
    },
  },
  {
    dataIndex: 'card_type',
    title: '卡类型',
    customRender: ({ value }) => {
      const color = {
        1: '#68be8d',
        2: '#cd5e3c',
        3: '#007b43',
      };
      const text = {
        1: 'QQ音乐',
        2: '网易云',
        3: '腾讯视频',
      };
      return h(Badge, { color: color[value], text: text[value] });
    },
  },
  {
    dataIndex: 'status',
    title: '状态',
    customRender: ({ value }) => {
      const color = value === 0 ? 'green' : 'red';
      const text = value === 0 ? '待发送' : '已发送';
      return h(Tag, { color }, () => text);
    },
  },
  {
    dataIndex: 'created_at',
    title: '入库时间',
  },
];

export const searchSchemas: FormSchema[] = [
  {
    field: 'card_type',
    label: '卡类型',
    component: 'Select',
    componentProps: {
      options: [
        {
          label: 'QQ音乐',
          value: 1,
        },
        {
          label: '网易云',
          value: 2,
        },
        {
          label: '腾讯视频',
          value: 3,
        },
      ],
    },
  },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    componentProps: {
      options: [
        {
          label: '待发送',
          value: 0,
        },
        {
          label: '已发送',
          value: 1,
        },
      ],
    },
  },
];
