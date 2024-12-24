import { BasicColumn, FormSchema } from '@/components/Table';
import { reactive } from 'vue';
import { listAlbums } from '@/api/album/album';
import { debounce } from 'lodash-es';
import { listUser } from '@/api/user/user';
import { getAudioList } from '@/api/album/audio';
import { formatSecondsToHMS } from '@/views/user/history/component/componentData';

export const columns: BasicColumn[] = [
  {
    title: '剧集',
    dataIndex: 'album_name',
  },
  {
    title: '点击量',
    dataIndex: 'total_click',
    sorter: {
      compare: (a, b) => a.total_click - b.total_click,
    },
  },
  {
    title: '收听量',
    dataIndex: 'total_play_count',
    sorter: {
      compare: (a, b) => a.total_play_count - b.total_play_count,
    },
  },
  {
    title: '播放用户',
    dataIndex: 'total_user_count',
    sorter: {
      compare: (a, b) => a.total_user_count - b.total_user_count,
    },
  },
  {
    title: '会员用户',
    dataIndex: 'total_vip_count',
    sorter: {
      compare: (a, b) => a.total_vip_count - b.total_vip_count,
    },
  },
  {
    title: '追剧用户',
    dataIndex: 'total_follow_count',
    sorter: {
      compare: (a, b) => a.total_follow_count - b.total_follow_count,
    },
  },
  {
    title: '付费转化率',
    dataIndex: 'rate',
    customRender: ({ value }) => {
      const rate = value * 100;
      return rate.toFixed(2) + '%';
    },
  },
];
export const userColumns: BasicColumn[] = [
  {
    title: '用户',
    dataIndex: 'user_info',
  },
  {
    title: '总播放数',
    dataIndex: 'total_play_count',
    sorter: {
      compare: (a, b) => a.total_play_count - b.total_play_count,
    },
  },
  {
    title: '追剧剧集',
    dataIndex: 'total_follow_count',
    sorter: {
      compare: (a, b) => a.total_follow_count - b.total_follow_count,
    },
  },
];

export const albumSearchSchemas: FormSchema[] = [
  {
    label: '剧集类型',
    field: 'is_commercial',
    component: 'Select',
    componentProps: {
      options: [
        {
          label: '商剧',
          value: '1',
        },
        {
          label: '免费剧',
          value: '0',
        },
      ],
      defaultValue: '1',
      allowClear: false,
    },
  },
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
    label: '是否VIP',
    field: 'is_vip_album',
    component: 'Select',
    componentProps: {
      options: [
        {
          label: '是',
          value: 1,
        },
        {
          label: '否',
          value: 0,
        },
      ],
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

export const userSearchSchemas: FormSchema[] = [
  {
    field: 'user_id',
    label: '用户ID',
    component: 'InputNumber',
  },
  {
    field: 'user_name',
    label: '用户名称',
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
    label: '充值用户',
    field: 'is_recharge_user',
    component: 'Select',
    componentProps: {
      options: [
        {
          label: '是',
          value: 1,
        },
      ],
    },
  },
];

export const listSearchSchemas: FormSchema[] = [
  {
    field: 'album_id',
    label: '剧集',
    component: 'ApiSelect',
    componentProps: ({ formModel }) => {
      const searchAdver = reactive({
        keyword: '',
      });
      return {
        api: listAlbums,
        resultField: 'items',
        labelField: 'info.name',
        valueField: 'album_id',
        params: searchAdver,
        showSearch: true,
        filterOption: false,
        onChange: () => {
          formModel.album_sound_id = [];
        },
        onSearch: debounce((e) => {
          searchAdver.keyword = e;
        }, 500),
      };
    },
  },
  {
    field: 'album_sound_id',
    label: '评论章节',
    component: 'ApiSelect',
    componentProps: ({ formModel }) => {
      if (!formModel.album_id) {
        return {
          options: [],
        };
      }
      return {
        immediate: false,
        api: getAudioList,
        params: { album_id: formModel.album_id },
        resultField: 'items',
        labelField: 'info.full_name',
        valueField: 'album_sound_id',
      };
    },
  },
  {
    label: 'VIP用户',
    field: 'is_vip_user',
    component: 'Select',
    componentProps: {
      options: [
        {
          label: '是',
          value: 1,
        },
      ],
    },
  },
];

export const statColumns: BasicColumn[] = [
  {
    title: '剧集',
    dataIndex: 'album_name',
    fixed: 'left',
  },
  {
    title: '上架时间',
    dataIndex: 'publish_time',
    width: 120,
  },
  {
    title: '总播放人次',
    dataIndex: 'total_user_count',
    width: 120,
    sorter: {
      compare: (a, b) => a.total_user_count - b.total_user_count,
    },
  },
  {
    title: 'VIP播放人次',
    dataIndex: 'total_vip_count',
    width: 120,
    sorter: {
      compare: (a, b) => a.total_vip_count - b.total_vip_count,
    },
  },
  {
    title: '音频时长',
    dataIndex: 'total_time',
    width: 120,
    customRender: ({ value }) => {
      //将秒数转为时分秒显示
      return formatSecondsToHMS(value);
    },
  },
  {
    title: '总播完量',
    width: 120,
    dataIndex: 'total_play_complete_count',
    sorter: {
      compare: (a, b) => a.total_play_complete_count - b.total_play_complete_count,
    },
  },
  {
    title: '总完播率',
    width: 120,
    dataIndex: 'total_play_complete_rate',
    customRender: ({ value }) => {
      return value.toFixed(2) + '%';
    },
    sorter: {
      compare: (a, b) => a.total_play_complete_rate - b.total_play_complete_rate,
    },
  },
  {
    title: '付费节点',
    width: 120,
    dataIndex: 'free_duration',
    customRender: ({ value }) => {
      //将秒数转为时分秒显示
      return formatSecondsToHMS(value);
    },
  },
  {
    title: '付费人次',
    width: 120,
    dataIndex: 'total_pay_user_count',
    sorter: {
      compare: (a, b) => a.total_pay_user_count - b.total_pay_user_count,
    },
  },
  {
    title: '付费转化率',
    width: 120,
    dataIndex: 'total_pay_rate',
    sorter: {
      compare: (a, b) => a.total_pay_rate - b.total_pay_rate,
    },
  },
  {
    title: '付费留存率',
    width: 120,
    dataIndex: 'total_pay_retention_rate',
    sorter: {
      compare: (a, b) => a.total_pay_retention_rate - b.total_pay_retention_rate,
    },
  },
  {
    title: '付费完播率',
    width: 120,
    dataIndex: 'total_pay_complete_rate',
    sorter: {
      compare: (a, b) => a.total_pay_complete_rate - b.total_pay_complete_rate,
    },
  },
];
