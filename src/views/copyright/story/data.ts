import { copyrightStoryOriginGet } from '@/api/copyright/story';
import { BasicColumn, FormSchema } from '@/components/Table';
import { Tag } from 'ant-design-vue';
import { h } from 'vue';

export const columns: BasicColumn[] = [
  {
    title: '短篇小说ID',
    dataIndex: 'user_story_id',
  },
  {
    title: '短篇小说名称',
    dataIndex: 'title',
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
    dataIndex: 'start_date',
  },
  {
    title: '结束时间',
    dataIndex: 'end_date',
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
    label: '小说名',
    component: 'Input',
  },
  {
    field: 'album_sort_id',
    label: '来源',
    component: 'ApiSelect',
    componentProps: {
      api: copyrightStoryOriginGet,
      resultField: 'items',
      labelField: 'name',
      valueField: 'id',
    },
  },
];
