import { getGroupList } from '@/api/album/group';
import { BasicColumn, FormSchema } from '@/components/Table';
import { Tag } from 'ant-design-vue';
import { h } from 'vue';

export const columns: BasicColumn[] = [
  {
    title: '剧集ID',
    dataIndex: 'album_id',
  },
  {
    title: '剧集名称',
    dataIndex: 'name',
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
        '1': '上架',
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
  {
    field: 'album_sort_id',
    label: '来源',
    component: 'ApiSelect',
    componentProps: {
      api: getGroupList,
      resultField: 'items',
      labelField: 'name',
      valueField: 'id',
    },
  },
];
