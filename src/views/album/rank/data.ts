import { listAlbums } from '@/api/album/album';
import { getInfoList } from '@/api/album/cv';
import { BasicColumn } from '@/components/Table';
import { debounce } from 'lodash-es';
import { reactive } from 'vue';

export interface ItemProps {
  columns: BasicColumn[];
  listUrl: string;
  createUrl: string;
  editUrl: string;
  deleteUrl: string;
  rowKey: string;
  title: string;
  schemas: Recordable[];
  omitArr?: string[];
  omitSchemas?: string[];
}

export const cvColumns: BasicColumn[] = [
  {
    title: 'CV',
    dataIndex: ['cv', 'nickname'],
  },
  {
    title: '排序',
    dataIndex: 'sort_order',
    width: 120,
    edit: true,
    editComponent: 'InputNumber',
  },
  {
    title: '添加时间',
    dataIndex: 'created_at',
    defaultHidden: true,
  },
];
export const albumColumns: BasicColumn[] = [
  {
    title: '排序',
    dataIndex: 'sort_order',
    width: 120,
    edit: true,
    editComponent: 'InputNumber',
  },
  {
    title: '剧名',
    dataIndex: 'album_name',
    customRender: ({ record }) => {
      return record.album.name + ' ' + record.album.series_name;
    },
  },
  {
    title: '添加时间',
    dataIndex: 'created_at',
    defaultHidden: true,
  },
];

export const hotColumns: BasicColumn[] = [
  {
    title: '排序',
    dataIndex: 'sort_order',
    width: 120,
    edit: true,
    editComponent: 'InputNumber',
  },
  {
    title: '标签',
    dataIndex: 'name',
  },
  {
    title: '添加时间',
    dataIndex: 'created_at',
    defaultHidden: true,
  },
];

export const searchColumns: BasicColumn[] = [
  {
    title: '搜索词',
    dataIndex: 'word',
  },
  {
    title: '添加时间',
    dataIndex: 'created_at',
    defaultHidden: true,
  },
];

export const albumSchemas = [
  {
    field: 'album_id',
    label: '剧名',
    component: 'ApiSelect',
    required: true,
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
];

export const cvSchemas = [
  {
    field: 'cv_id',
    label: 'CV',
    component: 'ApiSelect',
    required: true,
    componentProps: () => {
      const searchAdver = reactive({
        pageSize: '200',
        search_key: '',
      });
      return {
        api: getInfoList,
        showSearch: true,
        params: searchAdver,
        resultField: 'items',
        labelField: 'nickname',
        valueField: 'cv_id',
        filterOption: false,
        onSearch: debounce((e) => {
          searchAdver.search_key = e;
        }, 500),
      };
    },
  },
];
export const hotSchemas = [
  {
    field: 'name',
    label: '标签',
    component: 'Input',
    required: true,
  },
];
export const searchSchemas = [
  {
    field: 'word',
    label: '搜索词',
    component: 'Input',
    required: true,
  },
];
