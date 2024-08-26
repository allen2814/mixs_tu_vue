import { FormSchema } from '@/components/Form';
import { reactive } from 'vue';
import { listAlbums } from '@/api/album/album';
import { debounce } from 'lodash-es';
import { getAudioList, getDuration } from '@/api/album/audio';
import { uploadApi } from '@/api/sys/upload';

// @ts-ignore
export const BatchSchemas: FormSchema[] = [
  {
    field: 'nums',
    label: '弹幕数量',
    component: 'InputNumber',
    required: true,
    defaultValue: 10,
    componentProps: {
      min: 1,
      max: 200,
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
    label: '弹幕章节',
    component: 'ApiSelect',
    required: true,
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
        onChange: (e) => {
          getDuration(e).then((d) => {
            formModel.position_max = d.seconds;
          });
        },
      };
    },
  },
  {
    label: '弹幕位置/秒',
    field: 'position',
    component: 'TimeRangePicker',
    required: true,
    componentProps: {
      allowClear: false,
      showNow: false,
      valueFormat: 'HH:mm:ss',
    },
  },
  {
    label: '评论内容',
    field: 'content',
    component: 'Upload',
    required: true,
    componentProps: {
      accept: ['.xlsx'],
      api: uploadApi,
      uploadParams: {
        storage_mode: '1',
      },
    },
  },
];
