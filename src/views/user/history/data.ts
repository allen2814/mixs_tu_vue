import { BasicColumn, FormSchema } from '@/components/Table';
import { reactive } from 'vue';
import { listAlbums } from '@/api/album/album';
import { debounce } from 'lodash-es';
import { listUser } from '@/api/user/user';
import { getAudioList } from '@/api/album/audio';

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
