import { BasicColumn } from '@/components/Table';
import dayjs from 'dayjs';
import { Badge, Tag } from 'ant-design-vue';
import { h } from 'vue';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'name',
    title: '名称',
  },
  {
    dataIndex: 'money',
    title: '面值',
    width: 120,
    customRender: ({ text }) => {
      return text / 100 + '元';
    },
  },
  {
    dataIndex: 'exchage_code',
    title: '兑换码',
  },
  {
    dataIndex: 'end_time',
    title: '有效期',
    customRender: ({ text }) => {
      return dayjs.unix(text).format('YYYY-MM-DD HH:mm:ss');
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
