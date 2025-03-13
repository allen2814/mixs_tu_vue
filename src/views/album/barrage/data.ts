import { BasicColumn, FormSchema } from '@/components/Table';
import { h, reactive } from 'vue';
import { Badge, Switch } from 'ant-design-vue';
import { useMessage } from '@/hooks/web/useMessage';
import { changeStatus } from '@/api/album/barrage';
import { listAlbums } from '@/api/album/album';
import { debounce } from 'lodash-es';
import { listUser } from '@/api/user/user';
import { formatSecondsToHMS } from '@/views/user/history/component/componentData';
import { getAudioList } from '@/api/album/audio';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'album_name',
    title: '剧集',
    width: 250,
    ellipsis: false,
  },
  {
    dataIndex: 'sound_name',
    title: '章节',
    width: 180,
    ellipsis: false,
  },
  {
    dataIndex: 'user',
    title: '用户',
    width: 180,
  },
  {
    dataIndex: 'position',
    title: '弹幕位置/秒',
    width: 120,
    customRender: ({ value }) => {
      //将秒数转为时分秒显示
      return formatSecondsToHMS(value);
    },
  },
  {
    dataIndex: 'content',
    title: '内容',
    ellipsis: false,
  },
  {
    dataIndex: 'status',
    title: '展示',
    helpMessage: '开启后将展示给用户',
    width: 100,
    auth: ['album:barrage:status'],
    customRender: ({ record }) => {
      if (!Reflect.has(record, 'pendingStatus')) {
        record.pendingStatus = false;
      }
      return h(Switch, {
        checked: record.status,
        checkedValue: 1,
        unCheckedValue: 0,
        loading: record.pendingStatus,
        // @ts-ignore
        onChange(checked: number) {
          record.pendingStatus = true;
          const { createMessage } = useMessage();
          changeStatus(record.id, checked)
            .then(() => {
              record.status = checked;
              createMessage.success(`已成功修改展示状态`);
            })
            .catch(() => {
              createMessage.error('修改展示状态失败');
            })
            .finally(() => {
              record.pendingStatus = false;
            });
        },
      });
    },
  },
  {
    dataIndex: 'created_at',
    title: '时间',
    width: 170,
  },
  {
    dataIndex: 'type_id',
    title: '来源',
    width: 100,
    customRender: ({ value }) => {
      const color = value === 2 ? 'red' : 'green';
      const texts = value === 2 ? '虚拟' : '真实';
      return h(Badge, { color: color, text: texts });
    },
  },
];

export const schema: FormSchema[] = [
  {
    field: 'content',
    label: '弹幕内容',
    component: 'InputTextArea',
    required: true,
    colProps: {
      span: 24,
    },
    componentProps: {
      showCount: true,
      maxlength: 30,
      autoSize: true,
    },
  },
  {
    field: 'position',
    label: '弹幕位置/秒',
    component: 'InputNumber',
    required: true,
    colProps: {
      span: 24,
    },
  },
  {
    field: 'status',
    label: '展示',
    component: 'RadioButtonGroup',
    defaultValue: 1,
    componentProps: {
      options: [
        { label: '展示', value: 1 },
        { label: '不展示', value: 0 },
      ],
    },
    colProps: {
      span: 24,
    },
  },
  {
    field: 'album_sound_id',
    label: '评论章节',
    component: 'Select',
    required: true,
  },
  {
    field: 'id',
    label: 'ID',
    component: 'InputNumber',
    show: false,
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
    field: 'type_id',
    label: '评论来源',
    component: 'Select',
    componentProps: () => {
      return {
        options: [
          {
            label: '真实',
            value: 1,
          },
          {
            label: '虚拟',
            value: 2,
          },
        ],
      };
    },
  },
];
