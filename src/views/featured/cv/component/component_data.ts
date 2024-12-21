import { FormSchema } from '@/components/Form';
import { getcvList } from '@/api/album/cv';
import { reactive } from 'vue';
import { debounce } from 'lodash-es';
import { uploadImgApi } from '@/api/sys/upload';
import { listAlbums } from '@/api/album/album';
import dayjs, { Dayjs } from 'dayjs';

export const schemas: FormSchema[] = [
  {
    field: 'image_url',
    label: 'CV图',
    component: 'ImageUpload',
    required: true,
    componentProps: {
      api: uploadImgApi,
      uploadParams: {
        storage_mode: 2,
      },
      name: 'image',
      maxSize: 5,
      maxNumber: 1,
      multiple: false,
      accept: ['jpg', 'png', 'webp'],
    },
  },
  {
    field: 'cv_id',
    label: '关联CV',
    component: 'ApiSelect',
    required: true,
    componentProps: () => {
      const searchAdver = reactive({
        nickname: '',
      });
      return {
        api: getcvList,
        resultField: 'items',
        labelField: 'info.nickname',
        valueField: 'cv_id',
        immediate: true,
        showSearch: true,
        params: searchAdver,
        filterOption: false,
        onSearch: debounce((e) => {
          searchAdver.nickname = e;
        }, 500),
      };
    },
  },
  {
    field: 'album_ids',
    label: '展示剧集',
    component: 'ApiSelect',
    required: true,
    componentProps: ({ formModel }) => {
      if (!formModel.cv_id) {
        return {
          options: [],
        };
      }
      const searchAdver = reactive({
        keyword: '',
        cv_id: formModel.cv_id,
      });
      return {
        immediate: false,
        api: listAlbums,
        params: searchAdver,
        resultField: 'items',
        labelField: 'album_name',
        valueField: 'album_id',
        mode: 'multiple',
        showSearch: true,
        filterOption: false,
        onSearch: debounce((e) => {
          searchAdver.keyword = e;
        }, 500),
      };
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
        {
          label: '启用',
          value: 1,
        },
        {
          label: '禁用',
          value: 2,
        },
      ],
    },
  },
  {
    field: 'between_time',
    label: '时间范围',
    component: 'RangePicker',
    required: true,
    componentProps: {
      showTime: true,
      format: 'YYYY-MM-DD HH:mm',
      disabledDate: (current: Dayjs) => {
        return current && current < dayjs();
      },
    },
  },
];
