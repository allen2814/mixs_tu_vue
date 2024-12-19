import { BasicColumn, FormSchema } from '@/components/Table';
import { h, reactive } from 'vue';
import { listAlbums } from '@/api/album/album';
import { debounce } from 'lodash-es';
import { listUser } from '@/api/user/user';
import { listProps } from '@/api/order/prop';
import { Tag } from 'ant-design-vue';
import dayjs, { Dayjs } from 'dayjs';
import { getAudioList } from '@/api/album/audio';

export const columns: BasicColumn[] = [
  {
    title: '剧集',
    dataIndex: 'album_name',
  },
  {
    title: '用户',
    dataIndex: 'user_info',
  },
  {
    title: '礼物',
    dataIndex: 'props_name',
  },
  {
    title: '价值',
    dataIndex: ['consume', 'egold'],
    customRender: ({ record }) => {
      //取整
      return Math.floor(record.consume.egold);
    },
  },
  {
    title: '时间',
    dataIndex: ['created_at'],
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
    field: 'date_between',
    label: '时间',
    component: 'RangePicker',
    componentProps: {
      showTime: true,
    },
  },
  {
    field: 'props_id',
    label: '礼物',
    component: 'ApiSelect',
    componentProps: () => {
      const searchAdver = reactive({
        keyword: '',
        select: 'id,name',
      });
      return {
        api: listProps,
        labelField: 'name',
        valueField: 'id',
        immediate: true,
        showSearch: true,
        params: searchAdver,
        filterOption: false,
        onSearch: debounce((e) => {
          searchAdver.keyword = e;
        }),
      };
    },
  },
];

export const userColumns: BasicColumn[] = [
  {
    dataIndex: 'user_info',
    title: '用户',
  },
  {
    dataIndex: 'consumption_type',
    title: '消费类型',
    customRender: ({ value }) => {
      const color = value === 1 ? 'green' : 'red';
      const text = value === 1 ? '购买剧集' : '打赏';
      return h(Tag, { color }, () => text);
    },
  },
  {
    dataIndex: 'egold',
    title: '消费币数',
  },
  {
    dataIndex: 'remark',
    title: '备注',
  },
  {
    dataIndex: 'created_at',
    title: '添加时间',
  },
];

export const BatchSchemas: FormSchema[] = [
  {
    field: 'num',
    label: '投喂数量',
    component: 'InputNumber',
    required: true,
    componentProps: {
      min: 1,
      max: 100,
    },
  },
  {
    field: 'album_id',
    label: '剧集',
    required: true,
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
    label: '投喂章节',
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
    label: '投喂时间',
    field: 'date_range',
    component: 'RangePicker',
    required: true,
    componentProps: {
      showTime: true,
      disabledDate: (current: Dayjs) => {
        return current && current > dayjs();
      },
    },
  },
  {
    field: 'props_id',
    label: '投喂礼物',
    component: 'ApiSelect',
    componentProps: () => {
      const searchAdver = reactive({
        keyword: '',
        select: 'id,name',
      });
      return {
        api: listProps,
        labelField: 'name',
        valueField: 'id',
        immediate: true,
        showSearch: true,
        params: searchAdver,
        filterOption: false,
        onSearch: debounce((e) => {
          searchAdver.keyword = e;
        }),
        afterFetch: (list) => {
          return list.filter((item) => [27, 28, 29].includes(item.id));
        },
      };
    },
  },
];
