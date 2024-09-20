import { BasicColumn, FormSchema } from '@/components/Table';
import { h, reactive } from 'vue';
import { listAlbums } from '@/api/album/album';
import { debounce } from 'lodash-es';
import { listUser } from '@/api/user/user';
import { listProps } from '@/api/order/prop';
import { Tag } from 'ant-design-vue';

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
