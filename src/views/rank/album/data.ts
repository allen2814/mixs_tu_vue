import { BasicColumn, FormSchema } from '@/components/Table';
import { reactive } from 'vue';
import { listAlbums } from '@/api/album/album';
import { debounce } from 'lodash-es';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'album',
    title: '剧集',
    slots: { customRender: 'albumRender' },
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
    sorter: true,
    slots: { customRender: 'heatValueRender' },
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
          label: '连续季',
          value: '1,3',
        },
        {
          label: '全一期',
          value: '2',
        },
      ],
    },
  },
];

export const schemas: FormSchema[] = [
  {
    field: 'type',
    label: '类型',
    required: true,
    component: 'RadioGroup',
    defaultValue: 2,
    componentProps: ({ formActionType: { updateSchema } }) => {
      return {
        options: [
          {
            label: '自动控制',
            value: 1,
          },
          {
            label: '范围控制',
            value: 2,
          },
        ],
        onChange: (e) => {
          const values = e.target?.value;
          updateSchema([
            {
              field: 'initial_value',
              label: values === 1 ? '初始值' : '基础值',
              componentProps: {
                disabled: values === 1,
              },
            },
            {
              field: 'minimum_value',
              label: '最低值',
            },
          ]);
        },
      };
    },
  },
  {
    field: 'heat_value',
    label: '热度值',
    component: 'InputNumber',
    required: true,
    componentProps: {
      disabled: true,
      formatter: (e) => `${e}w`,
    },
    ifShow: (schema) => schema.values.type === 1,
  },
  {
    field: 'initial_value',
    label: '初始值',
    component: 'InputNumber',
    required: true,
    componentProps: {
      disabled: true,
    },
  },
  {
    field: 'minimum_value',
    label: '最低值',
    component: 'InputNumber',
    rules: [{ required: true, message: '请输入正确的最低值' }],
    componentProps: {
      maxlength: 8,
    },
    ifShow: (schema) => schema.values.type === 1,
  },
  {
    field: 'decay_coefficient',
    label: '衰减系数',
    component: 'InputNumber',
    required: true,
    componentProps: {
      disabled: true,
      formatter: (e) => Number(e)?.toFixed?.(4),
    },
    ifShow: (schema) => schema.values.type === 1,
  },
  {
    field: 'max_value',
    label: '最高倍数',
    component: 'InputNumber',
    required: true,
    componentProps: {
      disabled: true,
      precision: 2,
    },
    ifShow: (schema) => schema.values.type === 2,
  },
  {
    field: 'min_value',
    label: '最低倍数',
    component: 'InputNumber',
    required: true,
    componentProps: {
      disabled: true,
      precision: 2,
    },
    ifShow: (schema) => schema.values.type === 2,
  },
];
