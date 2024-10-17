import { BasicColumn, FormSchema } from '@/components/Table';
import { h, reactive } from 'vue';
import { Tag } from 'ant-design-vue';
import { uploadImgApi } from '@/api/sys/upload';
import { debounce } from 'lodash-es';
import { roleList } from '@/api/album/role';

export const roleColumns: BasicColumn[] = [
  {
    title: '角色名称',
    dataIndex: ['role', 'name'],
  },
  {
    title: '角色头像',
    dataIndex: ['role', 'avatar'],
  },
  {
    title: '允许投喂',
    dataIndex: ['role', 'is_feeding'],
    width: 100,
    customRender: ({ value }) => {
      const color = {
        1: 'success',
        0: 'error',
      };
      const text = {
        1: '是',
        0: '否',
      };
      return h(Tag, { color: color[value] }, () => text[value]);
    },
  },
  {
    title: '排序',
    width: 100,
    dataIndex: ['sort_order'],
  },
  {
    title: '创建时间',
    width: 150,
    dataIndex: ['created_at'],
  },
];

export const schemas: FormSchema[] = [
  {
    field: 'type',
    label: '方式',
    component: 'RadioGroup',
    defaultValue: 1,
    required: true,
    componentProps: {
      options: [
        {
          label: '新增',
          value: 1,
        },
        {
          label: '选择已有',
          value: 2,
        },
      ],
    },
  },
  {
    field: 'role_id',
    label: '角色',
    component: 'ApiSelect',
    required: true,
    ifShow: ({ model }) => {
      return model.type === 2;
    },
    componentProps: () => {
      const searchAdver = reactive({
        search_key: '',
      });
      return {
        api: roleList,
        resultField: 'items',
        labelField: 'name',
        valueField: 'role_id',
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
    field: 'role.avatar',
    label: '角色头像',
    component: 'CropperAvatar',
    componentProps: {
      accept: ['png', 'jpg', 'jpeg'],
      uploadParams: {
        storage_mode: 2,
      },
      uploadApi: uploadImgApi,
      name: 'image',
      width: 100,
      maxSize: 5,
      maxNumber: 1,
      multiple: false,
      showBtn: false,
    },
    ifShow: ({ model }) => {
      return model.type === 1;
    },
  },
  {
    field: 'role.name',
    label: '角色名称',
    component: 'Input',
    required: true,
    ifShow: ({ model }) => {
      return model.type === 1;
    },
  },
  {
    field: 'sort_order',
    label: '排序',
    component: 'InputNumber',
    helpMessage: '数值越小越靠前',
    required: true,
  },
  {
    field: 'role.is_feeding',
    label: '允许投喂',
    component: 'RadioGroup',
    defaultValue: 1,
    ifShow: ({ model }) => {
      return model.type === 1;
    },
    componentProps: {
      options: [
        {
          label: '是',
          value: 1,
        },
        {
          label: '否',
          value: 0,
        },
      ],
    },
  },
];

export const editSchemas: FormSchema[] = [
  {
    field: 'role.avatar',
    label: '角色头像',
    component: 'CropperAvatar',
    componentProps: {
      accept: ['png', 'jpg', 'jpeg'],
      uploadParams: {
        storage_mode: 2,
      },
      uploadApi: uploadImgApi,
      name: 'image',
      width: 100,
      maxSize: 5,
      maxNumber: 1,
      multiple: false,
      showBtn: false,
    },
  },
  {
    field: 'role.name',
    label: '角色名称',
    component: 'Input',
    required: true,
  },
  {
    field: 'sort_order',
    label: '排序',
    component: 'InputNumber',
    helpMessage: '数值越小越靠前',
    required: true,
  },
  {
    field: 'role.is_feeding',
    label: '允许投喂',
    component: 'RadioGroup',
    defaultValue: 1,
    componentProps: {
      options: [
        {
          label: '是',
          value: 1,
        },
        {
          label: '否',
          value: 0,
        },
      ],
    },
  },
];
