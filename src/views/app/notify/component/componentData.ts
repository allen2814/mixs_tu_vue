import { FormSchema } from '@/components/Form';
import { reactive } from 'vue';
import { listAlbums } from '@/api/album/album';
import { debounce } from 'lodash-es';
import dayjs from 'dayjs';
import { getAudioList } from '@/api/album/audio';
import { getStoryList } from '@/api/social/story';

export const schemas: FormSchema[] = [
  {
    field: 'title',
    label: '标题',
    component: 'Input',
    componentProps: {
      maxlength: 32,
      showCount: true,
    },
  },
  {
    field: 'alert',
    label: '内容',
    component: 'InputTextArea',
    required: true,
    componentProps: {
      autosize: {
        minRows: 4,
        maxRows: 8,
      },
      showCount: true,
      maxlength: 100,
    },
  },
  {
    field: 'status',
    label: '发送状态',
    component: 'RadioGroup',
    required: true,
    defaultValue: 1,
    componentProps: {
      options: [
        {
          label: '立即发送',
          value: 1,
        },
        {
          label: '定时发送',
          value: 8,
        },
      ],
    },
  },
  {
    field: 'cron_time',
    label: '发送时间',
    component: 'DatePicker',
    required: true,
    componentProps: () => {
      const currentValue = dayjs().add(1, 'hour').format('HH:mm');
      return {
        valueFormat: 'YYYY-MM-DD HH:mm',
        showNow: false,
        showTime: {
          format: 'HH:mm',
          defaultValue: dayjs(currentValue, 'HH:mm'),
        },
        disabledDate: (current) => {
          return current && current < dayjs().startOf('hour');
        },
      };
    },
    ifShow: ({ values }) => {
      return values.status === 8;
    },
  },
  {
    component: 'Divider',
    label: '跳转页面信息',
    field: 'divider',
  },
  {
    field: 'path',
    label: '跳转页面',
    component: 'Select',
    required: true,
    defaultValue: 'home',
    componentProps: {
      options: [
        {
          label: '首页',
          value: 'home',
        },
        {
          label: '剧集详情页',
          value: 'work_detail',
        },
        {
          label: '播放页',
          value: 'album_player',
        },
        {
          label: '小说详情页',
          value: 'novel_details',
        },
      ],
    },
  },
  {
    field: 'work_detail_id',
    label: '剧集',
    component: 'ApiSelect',
    required: true,
    componentProps: ({ formModel }) => {
      const search = reactive({
        keyword: '',
      });
      return {
        api: listAlbums,
        resultField: 'items',
        labelField: 'info.name',
        valueField: 'album_id',
        params: search,
        showSearch: true,
        filterOption: false,
        onChange: () => {
          formModel.album_sound_id = [];
        },
        onSearch: debounce((e) => {
          search.keyword = e;
        }, 500),
      };
    },
    ifShow: ({ values }) => {
      return values.path === 'work_detail';
    },
  },
  {
    field: 'album_id',
    label: '剧集',
    component: 'ApiSelect',
    required: true,
    componentProps: ({ formModel }) => {
      const search = reactive({
        keyword: '',
      });
      return {
        api: listAlbums,
        resultField: 'items',
        labelField: 'info.name',
        valueField: 'album_id',
        params: search,
        showSearch: true,
        filterOption: false,
        onChange: () => {
          formModel.album_sound_id = [];
        },
        onSearch: debounce((e) => {
          search.keyword = e;
        }, 500),
      };
    },
    ifShow: ({ values }) => {
      return values.path === 'album_player';
    },
  },
  {
    field: 'album_sound_id',
    label: '音频',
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
    ifShow: ({ values }) => {
      return values.path === 'album_player' && values.album_id;
    },
    required: true,
  },
  {
    field: 'novel_id',
    label: '小说',
    component: 'ApiSelect',
    required: true,
    componentProps: () => {
      const search = reactive({
        search_key: '',
      });
      return {
        api: getStoryList,
        resultField: 'items',
        labelField: 'title',
        valueField: 'user_story_id',
        params: search,
        showSearch: true,
        filterOption: false,
        onSearch: debounce((e) => {
          search.search_key = e;
        }, 500),
      };
    },
    ifShow: ({ values }) => {
      return values.path === 'novel_details';
    },
  },
  {
    component: 'Divider',
    label: '接收用户信息',
    field: 'divider',
  },
  {
    field: 'receiver_type',
    label: '接收用户群',
    labelWidth: 120,
    component: 'RadioButtonGroup',
    required: true,
    defaultValue: 'all',
    componentProps: {
      options: [
        {
          label: '全部用户',
          value: 'all',
        },
        {
          label: '指定用户',
          value: 'user',
        },
        {
          label: '条件用户',
          value: 'condition',
          disabled: true,
        },
      ],
    },
  },
  {
    field: 'receiver_ids',
    label: '用户ID',
    component: 'InputTextArea',
    required: true,
    componentProps: {
      placeholder: '请输入用户ID，多个用户ID用英文逗号分隔,最多1000个',
      autosize: {
        minRows: 4,
        maxRows: 8,
      },
    },
    ifShow: ({ values }) => {
      return values.receiver_type === 'user';
    },
  },
  {
    field: 'test_uid',
    label: '测试用户ID',
    slot: 'test',
    // componentProps: {
    //   enterButton: '发送测试',
    // },
  },
];
