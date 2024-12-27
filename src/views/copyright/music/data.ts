import { getGroupList } from '@/api/album/group';
import { BasicColumn, FormSchema } from '@/components/Table';
import { Tag } from 'ant-design-vue';
import { h } from 'vue';

export const columns: BasicColumn[] = [
  {
    title: '音乐ID',
    dataIndex: 'id',
  },
  {
    title: '音乐名称',
    dataIndex: 'audio_name',
  },
  {
    title: '来源',
    dataIndex: 'source_name',
  },
  {
    title: '剩余时间',
    dataIndex: 'days',
  },
  {
    title: '开始时间',
    dataIndex: 'start_time',
  },
  {
    title: '结束时间',
    dataIndex: 'end_time',
  },
  {
    dataIndex: 'status',
    title: '上架状态',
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
];

export const searchSchemas: FormSchema[] = [
  {
    field: 'keyword',
    label: '剧集名',
    component: 'Input',
  },
];
