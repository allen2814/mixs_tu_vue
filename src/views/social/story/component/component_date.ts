import { FormSchema } from '@/components/Form';
import { uploadImgApi } from '@/api/sys/upload';
import { reactive } from 'vue';
import { listUser } from '@/api/user/user';
import { debounce } from 'lodash-es';
import { listAlbums } from '@/api/album/album';
import { getStorySortList } from '@/api/social/story_sort';
import { copyrightStoryOriginGet } from '@/api/copyright/story';

export const schemas: FormSchema[] = [
  {
    field: 'title',
    label: '标题',
    component: 'Input',
    required: true,
    colProps: {
      lg: 24,
    },
  },
  {
    field: 'recommend_title',
    label: '推荐标语',
    component: 'Input',
    colProps: {
      lg: 24,
    },
  },
  {
    field: 'user_id',
    label: '发布用户',
    component: 'ApiSelect',
    required: true,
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
    field: 'album_id',
    label: '关联剧集',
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
    field: 'author.nickname',
    label: '作者',
    component: 'Input',
    required: true,
  },
  {
    field: 'user_story_sort_id',
    label: '上级分类',
    component: 'ApiTreeSelect',
    componentProps: {
      resultField: 'items',
      api: getStorySortList,
      labelField: 'name',
      valueField: 'parent_id',
    },
  },
  {
    field: 'source_id',
    label: '小说来源',
    component: 'ApiSelect',
    componentProps: () => {
      const searchAdver = reactive({
        keyword: '',
      });
      return {
        api: copyrightStoryOriginGet,
        resultField: 'items',
        labelField: 'name',
        valueField: 'id',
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
    field: 'keywords',
    label: '关键词',
    slot: 'tags',
  },
  {
    field: 'is_vip',
    label: 'VIP',
    required: true,
    component: 'RadioGroup',
    defaultValue: 0,
    componentProps: {
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
    },
  },
  {
    field: 'free_length',
    label: '免费比',
    component: 'InputNumber',
    defaultValue: 20,
    componentProps: {
      addonAfter: '%',
      max: 100,
      min: 0,
    },
    ifShow: ({ model }) => {
      return model.is_vip === 1;
    },
  },
  {
    field: 'status',
    label: '状态',
    component: 'RadioGroup',
    defaultValue: 1,
    required: true,
    componentProps: {
      options: [
        { label: '发布', value: 1 },
        { label: '下架', value: 0 },
      ],
    },
  },
  {
    field: 'is_hot',
    label: '热门',
    component: 'RadioGroup',
    defaultValue: 0,
    required: true,
    componentProps: {
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
    },
  },
  {
    field: 'ahead',
    label: '抢先',
    component: 'RadioGroup',
    defaultValue: 0,
    required: true,
    componentProps: {
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
    },
  },
  {
    field: 'cover_image',
    label: '封面',
    component: 'ImageUpload',
    componentProps: {
      api: uploadImgApi,
      uploadParams: {
        storage_mode: 2,
      },
      name: 'image',
      maxSize: 5,
      maxNumber: 1,
      multiple: false,
      accept: ['jpg', 'png'],
    },
  },
  {
    field: 'summary',
    label: '简介',
    component: 'InputTextArea',
    colProps: {
      lg: 24,
    },
    componentProps: {
      autoSize: {
        minRows: 3,
        maxRows: 5,
      },
    },
  },
  {
    field: 'content',
    label: '内容',
    component: 'Input',
    show: false,
    defaultValue: '',
  },
];

export const contentSchema: FormSchema[] = [
  {
    field: 'content',
    label: '内容',
    component: 'InputTextArea',
    required: true,
    componentProps: {
      showCount: true,
      allowClear: false,
      autosize: {
        minRows: 20,
        maxRows: 24,
      },
    },
  },
];

export const noticeSchemas: FormSchema[] = [
  {
    field: 'type',
    label: '类型',
    component: 'RadioGroup',
    required: true,
    defaultValue: 1,
    componentProps: {
      options: [
        {
          label: '通知',
          value: 1,
        },
      ],
    },
  },
  {
    field: 'title',
    label: '标题',
    component: 'Input',
    required: true,
  },
  {
    field: 'content',
    label: '内容',
    required: true,
    slot: 'content',
  },
  {
    field: 'remark',
    label: '备注',
    component: 'InputTextArea',
  },
];
