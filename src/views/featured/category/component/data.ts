import { BasicColumn, FormSchema } from '@/components/Table';
import { h, reactive } from 'vue';
import { Tag, Image } from 'ant-design-vue';
import { listAlbums } from '@/api/album/album';
import { debounce } from 'lodash-es';
import { getAudioList } from '@/api/album/audio';
import { uploadImgApi } from '@/api/sys/upload';
import dayjs, { Dayjs } from 'dayjs';
import { getStoryList } from '@/api/social/story';
import { getMusicAudioList } from '@/api/music/audio';

export const columns = (type: number) => {
  const text = {
    1: '关联剧集',
    2: '关联小说',
    3: '关联音乐',
  }[type];
  return [
    {
      title: '所属分类',
      dataIndex: 'category_name',
    },
    {
      title: text,
      dataIndex: 'album_name',
      ellipsis: false,
    },
    {
      title: '关联音频',
      dataIndex: 'sound_name',
      ellipsis: false,
      ifShow: () => type === 1,
    },
    {
      title: '图片',
      dataIndex: 'thumb_url',
      customRender: ({ record }) => {
        return h(Image, {
          src: record.thumb_url,
          height: 90,
          previewMask: record.thumb_url,
          fallback: 'https://rabbit-u.oss-cn-hangzhou.aliyuncs.com/common/empty.png',
        });
      },
    },
    {
      title: '排序',
      dataIndex: 'sort_order',
      width: 80,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 80,
      customRender: ({ record }) => {
        const text = record.status === 1 ? '正常' : '关闭';
        const color = record.status === 1 ? 'green' : 'red';
        return h(Tag, { color }, () => text);
      },
    },
    {
      title: '备注',
      dataIndex: 'description',
      defaultHidden: true,
      ellipsis: true,
    },
    {
      title: '有效时间',
      dataIndex: 'date',
    },
    {
      title: '创建时间',
      dataIndex: 'created_at',
      width: 180,
      defaultHidden: true,
    },
  ] as BasicColumn[];
};

export const schemas = (type: number) => {
  return [
    {
      field: 'category_id',
      label: '分类',
      component: 'InputNumber',
      required: true,
      show: false,
    },
    {
      field: 'story_id',
      label: '关联小说',
      component: 'ApiSelect',
      required: true,
      ifShow: () => type === 2,
      componentProps: () => {
        const searchAdver = reactive({
          search_key: '',
        });
        return {
          api: getStoryList,
          resultField: 'items',
          labelField: 'title',
          valueField: 'user_story_id',
          params: searchAdver,
          showSearch: true,
          filterOption: false,
          onSearch: debounce((e) => {
            searchAdver.search_key = e;
          }, 500),
        };
      },
    },
    {
      field: 'album_id',
      label: '关联剧集',
      component: 'ApiSelect',
      required: true,
      ifShow: () => type === 1,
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
            formModel.sound_id = [];
          },
          onSearch: debounce((e) => {
            searchAdver.keyword = e;
          }, 500),
        };
      },
    },
    {
      field: 'music_id',
      label: '关联音乐',
      component: 'ApiSelect',
      required: true,
      ifShow: () => type === 3,
      componentProps: () => {
        const searchAdver = reactive({
          keyword: '',
        });
        return {
          api: getMusicAudioList,
          resultField: 'items',
          labelField: 'audio_name',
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
      field: 'sound_id',
      label: '关联音频',
      component: 'ApiSelect',
      ifShow: () => type === 1,
      componentProps: ({ formModel }) => {
        if (!formModel.album_id) {
          return {
            options: [],
          };
        }
        return {
          api: getAudioList,
          params: { album_id: formModel.album_id },
          immediate: false,
          resultField: 'items',
          labelField: 'info.full_name',
          valueField: 'album_sound_id',
        };
      },
    },
    {
      field: 'thumb_url',
      label: '图片',
      component: 'ImageUpload',
      required: true,
      componentProps: {
        maxSize: 10,
        api: uploadImgApi,
        uploadParams: {
          storage_mode: 2,
        },
        name: 'image',
        maxNumber: 1,
        multiple: false,
      },
    },
    {
      field: 'sort_order',
      label: '排序',
      defaultValue: 1,
      component: 'InputNumber',
      required: true,
    },
    {
      field: 'status',
      label: '状态',
      component: 'RadioGroup',
      required: true,
      defaultValue: 1,
      componentProps: {
        options: [
          { label: '启用', value: 1 },
          { label: '禁用', value: 0 },
        ],
      },
    },
    {
      field: 'description',
      label: '描述',
      component: 'InputTextArea',
    },
    {
      field: 'between_time',
      label: '有效时间',
      component: 'RangePicker',
      componentProps: {
        showTime: true,
        format: 'YYYY-MM-DD HH:mm',
        disabledDate: (current: Dayjs) => {
          //限制当前日期之前的时间不能选择
          return current && current < dayjs();
        },
      },
    },
  ] as FormSchema[];
};
