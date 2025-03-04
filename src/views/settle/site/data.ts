import { BasicColumn, FormSchema } from '@/components/Table';
import { reactive } from 'vue';
import { listAlbums } from '@/api/album/album';
import { debounce } from 'lodash-es';
import { listUser } from '@/api/user/user';
import { formatNumber } from '@/utils/format';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'album',
    title: '剧集',
  },
  {
    dataIndex: 'statement_date',
    title: '日期',
    sorter: true,
  },
  {
    dataIndex: 'statement_income',
    title: '金额',
    customRender: ({ value }) => {
      if (!value) return 0;
      return formatNumber(value, 10000);
    },
    sorter: true,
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
      valueFormat: 'YYYY-MM',
      picker: 'month',
    },
  },
];

export const surplusColumns: BasicColumn[] = [
  {
    dataIndex: 'user',
    title: '用户',
  },
  {
    dataIndex: 'statement_date',
    title: '日期',
  },
  {
    dataIndex: 'distributable_income',
    title: '用户月可分配收益',
    customRender: ({ value }) => {
      if (!value) return 0;
      return formatNumber(value, 10000);
    },
    sorter: true,
  },
  {
    dataIndex: 'distributed_income',
    title: '用户月已分配收益',
    customRender: ({ value }) => {
      if (!value) return 0;
      return formatNumber(value, 10000);
    },
    sorter: true,
  },
  {
    dataIndex: 'balance',
    title: '平台结余',
    customRender: ({ value }) => {
      if (!value) return 0;
      return formatNumber(value, 10000);
    },
    sorter: true,
  },
  {
    dataIndex: 'total_income',
    title: '平台分成收入',
    customRender: ({ value }) => {
      if (!value) return 0;
      return formatNumber(value, 10000);
    },
    sorter: true,
  },
  {
    dataIndex: 'balance_income',
    title: '平台总收入',
    customRender: ({ value }) => {
      if (!value) return 0;
      return formatNumber(value, 10000);
    },
    sorter: true,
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
      valueFormat: 'YYYY-MM',
      picker: 'month',
    },
  },
];

export const earningsColumns: BasicColumn[] = [
  {
    dataIndex: 'statement_date',
    title: '日期',
  },
  {
    dataIndex: 'income',
    title: '当月总收益',
    customRender: ({ value }) => {
      if (!value) return 0;
      return formatNumber(value, 10000);
    },
    sorter: true,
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
      valueFormat: 'YYYY-MM',
      picker: 'month',
    },
  },
];
