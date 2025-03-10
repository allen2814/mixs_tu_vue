// @ts-ignore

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
    dataIndex: 'user',
    title: '用户',
  },
  {
    dataIndex: 'statement_date',
    title: '日期',
  },
  {
    dataIndex: 'total_amount',
    title: '当月总计有效播放',
  },
  {
    dataIndex: 'amount',
    title: '用户有效播放',
  },
  {
    dataIndex: 'distributable_income',
    title: '用户当月可分配收益',
    customRender: ({ value }) => {
      if (!value) return 0;
      return formatNumber(value, 10000);
    },
    sorter: true,
  },
  {
    dataIndex: 'total_income',
    title: '剧集分成前收入',
    customRender: ({ value }) => {
      if (!value) return 0;
      return formatNumber(value, 10000);
    },
    sorter: true,
  },
  {
    dataIndex: 'ratio',
    title: '剧集分成比例',
    customRender: ({ value }) => {
      if (!value) return 0;
      return `${value * 100}%`;
    },
  },
  {
    dataIndex: 'album_income',
    title: '剧集收入',
    customRender: ({ value }) => {
      if (!value) return 0;
      return formatNumber(value, 10000);
    },
    sorter: true,
  },
  {
    dataIndex: 'platform_income',
    title: '平台收入',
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

export const indexColumns: BasicColumn[] = [
  {
    dataIndex: 'album',
    title: '剧集',
  },
  {
    dataIndex: 'statement_date',
    title: '日期',
  },
  {
    dataIndex: 'statement_income',
    title: '结算金额',
    customRender: ({ value }) => {
      if (!value) return 0;
      return formatNumber(value, 10000);
    },
    sorter: true,
  },
  {
    dataIndex: 'subsidy_income',
    title: '平台补贴',
    edit: true,
    editRule: true,
    editRender: ({ currentValue }) => {
      if (!currentValue) return 0;
      return formatNumber(Number(currentValue), 1);
    },
    editComponent: 'InputNumber',
    auth: ['settle:earnings:subsidy'],
  },
  {
    dataIndex: 'total_income',
    title: '平台结算',
    customRender: ({ value }) => {
      if (!value) return 0;
      return formatNumber(value, 10000);
    },
  },
  {
    dataIndex: 'created_at',
    title: '添加时间',
  },
];

export const indexSearchSchemas: FormSchema[] = [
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
        filterOption: false,
        immediate: true,
        showSearch: true,
        params: searchAdver,
        onSearch: debounce((e) => {
          searchAdver.keyword = e;
        }, 500),
      };
    },
  },
  {
    field: 'statement_date',
    label: '日期',
    component: 'RangePicker',
    componentProps: {
      valueFormat: 'YYYY-MM',
      picker: 'month',
    },
  },
];

export const drawerColumns: BasicColumn[] = [
  {
    dataIndex: 'album',
    title: '剧集',
  },
  {
    dataIndex: 'sound',
    title: '音频',
  },
  {
    dataIndex: 'statement_date',
    title: '日期',
  },
  {
    dataIndex: 'created_at',
    title: '添加时间',
  },
];
