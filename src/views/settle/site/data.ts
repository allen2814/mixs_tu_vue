import { BasicColumn, FormSchema } from '@/components/Table';
import { reactive } from 'vue';
import { listAlbums } from '@/api/album/album';
import { debounce } from 'lodash-es';
import { listUser } from '@/api/user/user';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'album',
    title: '剧集',
  },
  {
    dataIndex: 'date',
    title: '日期',
  },
  {
    dataIndex: 'a',
    title: '金额',
  },
  {
    dataIndex: 'created_at',
    title: '添加时间',
  },
];

export const searchSchemas: FormSchema[] = [
  {
    field: 'album_id',
    label: '剧集',
    component: 'ApiSelect',
    componentProps: () => {
      const searchAdver = reactive({
        keyword: '',
      });
      return {
        api: listAlbums,
        resultField: 'items',
        labelField: 'info.name',
        valueField: 'album_id',
        immediate: true,
        showSearch: true,
        params: searchAdver,
        filterOption: false,
        onSearch: debounce((e) => {
          searchAdver.keyword = e;
        }, 500),
      };
    },
  },
  {
    field: 'date',
    label: '日期',
    component: 'RangePicker',
    componentProps: {
      valueFormat: 'YYYY-MM-DD',
    },
  },
];

export const surplusColumns: BasicColumn[] = [
  {
    dataIndex: 'user',
    title: '用户',
  },
  {
    dataIndex: 'date',
    title: '日期',
  },
  {
    dataIndex: 'a',
    title: '用户月可分配收益',
  },
  {
    dataIndex: 'b',
    title: '用户月已分配收益',
  },
  {
    dataIndex: 'c',
    title: '平台结余',
  },
  {
    dataIndex: 'd',
    title: '平台分成收入',
  },
  {
    dataIndex: 'e',
    title: '平台总收入',
  },
];

export const surplusSearchSchemas: FormSchema[] = [
  {
    field: 'user_id',
    label: '用户',
    component: 'ApiSelect',
    componentProps: () => {
      const search = reactive({
        search_key: '',
      });
      return {
        api: listUser,
        resultField: 'items',
        labelField: 'lable',
        valueField: 'user_id',
        showSearch: true,
        params: search,
        immediate: false,
        filterOption: false,
        onSearch: debounce((e) => {
          search.search_key = e;
        }, 500),
      };
    },
  },
  {
    field: 'date',
    label: '日期',
    component: 'RangePicker',
    componentProps: {
      valueFormat: 'YYYY-MM-DD',
    },
  },
];

export const earningsColumns: BasicColumn[] = [
  {
    dataIndex: 'date',
    title: '日期',
  },
  {
    dataIndex: 'a',
    title: '当月总收益',
  },
  {
    dataIndex: 'created_at',
    title: '添加时间',
  },
];

export const earningsSearchSchemas: FormSchema[] = [
  {
    field: 'date',
    label: '日期',
    component: 'RangePicker',
    componentProps: {
      valueFormat: 'YYYY-MM-DD',
    },
  },
];
