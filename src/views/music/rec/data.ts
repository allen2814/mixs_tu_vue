import { BasicColumn } from '@/components/Table';
import { Tag, Image } from 'ant-design-vue';
import { h } from 'vue';

export const columns: BasicColumn[] = [
  {
    title: '音乐名称',
    dataIndex: 'music',
    customRender: ({ value }) => {
      if (!value) return null;
      return h('div', {}, value.audio_name);
    },
  },
  {
    title: '封面',
    dataIndex: 'thumb_url',
    customRender: ({ value }) => {
      return h(Image, {
        src: value,
        height: 90,
        width: 100,
        fallback: 'https://rabbit-u.oss-cn-hangzhou.aliyuncs.com/common/empty.png',
      });
    },
  },
  {
    title: '排序',
    dataIndex: 'sort_order',
    width: 80,
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 100,
    customRender: ({ record }) => {
      const text = record.status === 1 ? '正常' : '隐藏';
      const color = record.status === 1 ? 'green' : '#f2f2f2';
      return h(Tag, { color }, () => text);
    },
  },
  {
    title: '生效时间',
    dataIndex: 'start_time',
  },
  {
    title: '到期时间',
    dataIndex: 'end_time',
  },
];

export interface tabList {
  key: string;
  tab: string;
  width: number;
  height: number;
}
