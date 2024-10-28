import { BasicColumn, FormSchema } from '@/components/Table';
import { reactive } from 'vue';
import { listAlbums } from '@/api/album/album';
import { debounce } from 'lodash-es';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'album',
    title: '剧集',
  },
  {
    dataIndex: 'total_click_sum',
    title: '总播放量',
    sortDirections: ['descend'],
    sorter: true,
  },
  {
    dataIndex: 'heat_value',
    title: '热度值',
    sortDirections: ['descend'],
    sorter: false,
  },
  {
    dataIndex: 'day_click_sum',
    title: '日播放量',
    sortDirections: ['descend'],
    sorter: true,
  },
  {
    dataIndex: 'week_click_sum',
    title: '周播放量',
    sortDirections: ['descend'],
    sorter: true,
  },
  {
    dataIndex: 'month_click_sum',
    title: '月播放量',
    sortDirections: ['descend'],
    sorter: true,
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
        labelField: 'album_name',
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
    label: '系列类型',
    field: 'series_type',
    component: 'Select',
    componentProps: {
      options: [
        {
          label: '全一季',
          value: 1,
        },
        {
          label: '全一期',
          value: 2,
        },
        {
          label: '多季',
          value: 3,
        },
      ],
    },
  },
];
