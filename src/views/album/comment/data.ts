import { BasicColumn, FormSchema } from '@/components/Table';
import { h, reactive } from 'vue';
import { Badge, Switch } from 'ant-design-vue';
import { useMessage } from '@/hooks/web/useMessage';
import { changeFilter, changeRecommend, changeTop } from '@/api/album/comment';
import dayjs, { Dayjs } from 'dayjs';
import { listAlbums } from '@/api/album/album';
import { changeBan, listUser } from '@/api/user/user';
import { debounce } from 'lodash-es';
import { getAudioList } from '@/api/album/audio';
import { uploadApi } from '@/api/sys/upload';

export const columns: BasicColumn[] = [
  {
    dataIndex: ['album', 'name'],
    title: '剧集',
    width: 150,
    ellipsis: false,
    fixed: 'left',
  },
  {
    dataIndex: 'user',
    title: '用户',
    width: 150,
  },
  {
    dataIndex: 'content',
    title: '内容',
    ellipsis: false,
  },
  {
    dataIndex: 'original_content',
    title: '原文',
    ellipsis: false,
  },
  {
    dataIndex: 'sound_name',
    title: '章节',
    width: 150,
    ellipsis: false,
  },
  {
    dataIndex: 'is_fake',
    title: '来源',
    width: 80,
    customRender: ({ value }) => {
      const color = value === 1 ? 'red' : 'green';
      const texts = value === 1 ? '虚拟' : '真实';
      return h(Badge, { color: color, text: texts });
    },
  },
  {
    dataIndex: 'created_at',
    title: '时间',
    width: 150,
  },
  {
    dataIndex: 'restore',
    title: '恢复',
  },
  {
    dataIndex: 'is_filter_content',
    title: '过滤',
    width: 80,
    auth: 'album:comment:filter',
    helpMessage: '开启后将过滤敏感词后展示',
    customRender: ({ record }) => {
      if (!Reflect.has(record, 'pendingFilter')) {
        record.pendingFilter = false;
      }
      return h(Switch, {
        checked: record.is_filter_content,
        checkedValue: 1,
        unCheckedValue: 0,
        loading: record.pendingFilter,
        // @ts-ignore
        onChange(checked: number) {
          record.pendingFilter = true;
          const { createMessage } = useMessage();
          changeFilter(record.comment_id, checked)
            .then(() => {
              record.is_filter_content = checked;
              createMessage.success(`已成功修改过滤状态`);
            })
            .catch(() => {
              createMessage.error('修改过滤状态失败');
            })
            .finally(() => {
              record.pendingFilter = false;
            });
        },
      });
    },
  },
  {
    dataIndex: 'is_recom',
    title: '推荐',
    width: 80,
    helpMessage: '开启后评论推荐',
    auth: 'album:comment:recommend',
    customRender: ({ record }) => {
      if (!Reflect.has(record, 'pendingRecom')) {
        record.pendingRecom = false;
      }
      return h(Switch, {
        checked: record.is_recom,
        checkedValue: 1,
        unCheckedValue: 0,
        loading: record.pendingRecom,
        // @ts-ignore
        onChange(checked: number) {
          record.pendingRecom = true;
          const { createMessage } = useMessage();
          changeRecommend(record.comment_id, checked)
            .then(() => {
              record.is_recom = checked;
              createMessage.success(`已成功修改状态`);
            })
            .catch(() => {
              createMessage.error('修改失败');
            })
            .finally(() => {
              record.pendingRecom = false;
            });
        },
      });
    },
  },
  {
    dataIndex: 'is_top',
    title: '置顶',
    width: 80,
    auth: 'album:comment:top',
    helpMessage: '开启后评论置顶',
    customRender: ({ record }) => {
      if (!Reflect.has(record, 'pendingTop')) {
        record.pendingTop = false;
      }
      return h(Switch, {
        checked: record.is_top,
        checkedValue: 1,
        unCheckedValue: 0,
        loading: record.pendingTop,
        // @ts-ignore
        onChange(checked: number) {
          record.pendingTop = true;
          const { createMessage } = useMessage();
          changeTop(record.comment_id, checked)
            .then(() => {
              record.is_top = checked;
              createMessage.success(`已成功修改状态`);
            })
            .catch(() => {
              createMessage.error('修改失败');
            })
            .finally(() => {
              record.pendingTop = false;
            });
        },
      });
    },
  },
  {
    dataIndex: 'user.status',
    title: '禁言',
    width: 80,
    auth: 'album:comment:user',
    helpMessage: '开启后用户无法发布评论',
    customRender: ({ record }) => {
      if (!Reflect.has(record, 'pendingBan')) {
        record.pendingBan = false;
      }
      return h(Switch, {
        checked: record.user.status,
        checkedValue: -3,
        unCheckedValue: 1,
        loading: record.pendingBan,
        // @ts-ignore
        onChange(checked: number) {
          record.pendingBan = true;
          const { createMessage } = useMessage();
          changeBan(record.user_id, checked)
            .then(() => {
              record.user.status = checked;
              createMessage.success(`禁言成功`);
            })
            .catch(() => {
              createMessage.error('禁言失败');
            })
            .finally(() => {
              record.pendingBan = false;
            });
        },
      });
    },
  },
];

export const Schemas: FormSchema[] = [
  {
    field: 'user_id',
    label: '用户',
    required: true,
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
    field: 'is_fake',
    label: '虚拟评价',
    component: 'Input',
    defaultValue: 1,
    required: true,
    show: false,
  },
  {
    label: '评论时间',
    field: 'date_type',
    component: 'RadioGroup',
    defaultValue: '1',
    required: true,
    componentProps: {
      options: [
        {
          label: '随机',
          value: '1',
        },
        {
          label: '当前时间',
          value: '2',
        },
        {
          label: '指定时间',
          value: '3',
        },
        {
          label: '范围时间',
          value: '4',
        },
      ],
    },
  },
  {
    label: '选择时间',
    field: 'date',
    component: 'DatePicker',
    required: true,
    componentProps: {
      showTime: true,
      disabledDate: (current: Dayjs) => {
        return current && current > dayjs();
      },
    },
    ifShow: ({ values }) => {
      return values.date_type === '3';
    },
  },
  {
    label: '选择时间',
    field: 'date_range',
    component: 'RangePicker',
    required: true,
    componentProps: {
      showTime: true,
      disabledDate: (current: Dayjs) => {
        return current && current > dayjs();
      },
    },
    ifShow: ({ values }) => {
      return values.date_type === '4';
    },
  },
  {
    label: '评论内容',
    field: 'content',
    component: 'InputTextArea',
    required: true,
    componentProps: {
      showCount: true,
      maxlength: 200,
      autoSize: { minRows: 3, maxRows: 5 },
    },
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
        labelField: 'album_name',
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
    field: 'is_fake',
    label: '评论来源',
    component: 'Select',
    componentProps: () => {
      return {
        options: [
          {
            label: '真实',
            value: 0,
          },
          {
            label: '虚拟',
            value: 1,
          },
        ],
      };
    },
  },
];

export const BatchSchemas: FormSchema[] = [
  {
    field: 'nums',
    label: '评论数量',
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
    label: '评论章节',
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
      };
    },
  },
  {
    field: 'is_fake',
    label: '虚拟评价',
    component: 'Input',
    defaultValue: 1,
    required: true,
    show: false,
  },
  {
    label: '评论时间',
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

export const libraryColumns: BasicColumn[] = [
  {
    title: '内容',
    dataIndex: 'content',
  },
];

export const librarySearchSchemas: FormSchema[] = [
  {
    field: 'type',
    label: '添加方式',
    component: 'RadioGroup',
    required: true,
    defaultValue: 1,
    componentProps: () => {
      return {
        options: [
          {
            label: '手动添加',
            value: 1,
          },
          {
            label: '批量添加',
            value: 2,
          },
        ],
      };
    },
  },
  {
    field: 'content',
    label: '评论内容',
    component: 'InputTextArea',
    required: true,
    componentProps: {
      autoSize: { minRows: 6, maxRows: 12 },
      placeholder: '请输入评论内容，每行一个评论，最多200行',
    },
    ifShow: ({ values }) => {
      return values.type === 1;
    },
  },
  {
    field: 'content_file',
    label: '评论文件',
    component: 'Upload',
    required: true,
    componentProps: {
      accept: ['.xlsx'],
      api: uploadApi,
      uploadParams: {
        storage_mode: '1',
      },
      maxSize: 5,
    },
    ifShow: ({ values }) => {
      return values.type === 2;
    },
  },
];
