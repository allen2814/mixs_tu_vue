import { BasicColumn, FormSchema } from '@/components/Table';
import { h, reactive } from 'vue';
import { Image, Tag } from 'ant-design-vue';
import { uploadApi } from '@/api/sys/upload';
import { debounce } from 'lodash-es';
import { getMusicAlbumList } from '@/api/music/album';
import { getMusicSingerList } from '@/api/music/singer';

export const columns: BasicColumn[] = [
  {
    title: '音频名称',
    dataIndex: 'audio_name',
  },
  {
    title: '歌手',
    dataIndex: 'singers',
    customRender: ({ record }) => {
      if (!record) return h('div', {}, '');
      const { singers } = record;
      return h('div', {}, singers.join(','));
    },
  },
  {
    title: '封面',
    dataIndex: 'img',
    customRender: ({ value }) => {
      return h(Image, {
        src: value,
        height: 60,
        width: 60,
        fallback: 'https://rabbit-u.oss-cn-hangzhou.aliyuncs.com/common/empty.png',
      });
    },
  },
  {
    title: '专辑名',
    dataIndex: 'album',
    customRender: ({ value }) => {
      if (!value) return null;
      return h('span', {}, value.name);
    },
  },
  {
    dataIndex: 'status',
    title: '状态',
    customRender: ({ value }) => {
      const text = {
        1: '已发布',
        0: '待发布',
        2: '定时发布',
      };
      const color = {
        1: '#88cb7f',
        0: '#ff4d4f',
        2: '#ffc53d',
      };
      return h(Tag, { color: color[value] }, () => text[value]);
    },
  },
  {
    title: '时长/秒',
    dataIndex: 'seconds',
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
  },
  {
    title: '发布时间',
    dataIndex: 'published_at',
  },
];

export const schemas: FormSchema[] = [
  {
    field: 'audio_name',
    label: '音频名称',
    component: 'Input',
    required: true,
  },
  {
    field: 'singer_ids',
    label: '关联歌手',
    component: 'ApiSelect',
    componentProps: () => {
      // const searchAdver = reactive({
      //   search_key: '',
      // });
      return {
        api: getMusicSingerList,
        resultField: 'items',
        labelField: 'name',
        valueField: 'id',
        immediate: false,
        // showSearch: true,
        // params: searchAdver,
        filterOption: false,
        mode: 'multiple',
        // onSearch: debounce((e) => {
        //   searchAdver.search_key = e;
        // }, 500),
      };
    },
  },
  {
    field: 'singer_names',
    label: '新增歌手',
    slot: 'singer_names',
  },
  {
    field: 'seconds',
    label: '时长/秒',
    component: 'InputNumber',
    required: true,
  },
  {
    field: 'malbum_id',
    label: '所属专辑',
    component: 'ApiSelect',
    componentProps: () => {
      const searchAdver = reactive({
        search_key: '',
      });
      return {
        api: getMusicAlbumList,
        resultField: 'items',
        labelField: 'name',
        valueField: 'id',
        immediate: true,
        showSearch: true,
        params: searchAdver,
        filterOption: false,
        onSearch: debounce((e) => {
          searchAdver.search_key = e;
        }, 500),
      };
    },
  },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    required: true,
    componentProps: {
      options: [
        {
          label: '待发布',
          value: '0',
          key: '0',
        },
        {
          label: '已发布',
          value: '1',
          key: '1',
        },
        {
          label: '发布中',
          value: '2',
          key: '2',
        },
      ],
    },
  },
  {
    field: 'img',
    label: '封面',
    component: 'ImageUpload',
    required: true,
    componentProps: {
      uploadParams: {
        storage_mode: 2,
      },
      path: '/music/cover/',
      direct: true,
      whSize: {
        width: 1440,
        height: 1440,
      },
      accept: ['jpg', 'png', 'webp'],
      name: 'img',
      maxSize: 5,
      maxNumber: 1,
      multiple: false,
    },
  },
  {
    field: 'url',
    label: '音频文件',
    component: 'Upload',
    required: true,
    componentProps: {
      api: uploadApi,
      uploadParams: {
        storage_mode: 2,
      },
      path: '/music/audio/',
      accept: ['audio/*'],
      maxSize: 500,
      maxNumber: 1,
      direct: true,
    },
  },
  {
    field: 'lyric',
    label: '歌词文件',
    component: 'Upload',
    componentProps: {
      api: uploadApi,
      changeName: false,
      uploadParams: {
        storage_mode: 2,
      },
      path: '/music/lyric/',
      maxSize: 500,
      accept: ['lrc'],
      maxNumber: 1,
      direct: true,
    },
  },
];
