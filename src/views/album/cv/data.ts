import { BasicColumn, FormSchema } from '@/components/Table';
import { h } from 'vue';
import { Avatar } from 'ant-design-vue';
import { getGroupList } from '@/api/album/group';
import { listUser } from '@/api/user/user';
import { uploadApi, uploadImgApi } from '@/api/sys/upload';

//'user_id', 'org_id', 'is_delete',  'nickname', 'avatar', 'sex', 'sound_ray', 'blood_type',
// 'duty', 'birthday', 'alias', 'intro','created_at', 'updated_at'
export const columns: BasicColumn[] = [
  {
    title: '用户',
    dataIndex: 'user_id',
  },
  {
    title: '组织',
    dataIndex: 'org_id',
  },
  {
    title: '昵称',
    dataIndex: ['info', 'nickname'],
  },
  {
    title: '头像',
    dataIndex: ['info', 'avatar'],
    customRender: ({ value }) => {
      return h(Avatar, {
        src: value,
        size: 'large',
      });
    },
  },
  {
    title: '性别',
    dataIndex: ['info', 'sex'],
    customRender: ({ value }) => {
      switch (value) {
        case 1:
          return '男';
        case 2:
          return '女';
        default:
          return '未知';
      }
    },
  },
  {
    title: '声线地址',
    dataIndex: ['info', 'sound_ray'],
  },
  {
    title: '血型',
    dataIndex: ['info', 'blood_type'],
  },
  {
    title: '职业',
    dataIndex: ['info', 'duty'],
  },
  {
    title: '生日',
    dataIndex: ['info', 'birthday'],
  },
  {
    title: '别名',
    dataIndex: ['info', 'alias'],
  },
  {
    title: '资料履历',
    dataIndex: ['info', 'intro'],
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
  },
  {
    title: '更新时间',
    dataIndex: 'updated_at',
    defaultHidden: true,
  },
];

export const schemas: FormSchema[] = [
  {
    field: 'user_id',
    label: '用户',
    component: 'ApiSelect',
    required: true,
    componentProps: {
      api: listUser,
      resultField: 'items',
      labelField: 'name',
      valueField: 'user_id',
    },
  },
  {
    field: 'org_id',
    label: '组织',
    component: 'ApiSelect',
    required: true,
    componentProps: {
      api: getGroupList,
      resultField: 'items',
      labelField: 'name',
      valueField: 'org_id',
    },
  },
  {
    field: 'info.nickname',
    label: '昵称',
    component: 'Input',
    required: true,
  },
  {
    field: 'info.avatar',
    label: '头像',
    component: 'CropperAvatar',
    required: true,
    componentProps: {
      uploadApi: uploadImgApi,
      width: 100,
      showBtn: false,
    },
  },
  {
    field: 'info.sex',
    label: '性别',
    component: 'Select',
    defaultValue: 1,
    componentProps: {
      options: [
        {
          label: '男',
          value: 1,
        },
        {
          label: '女',
          value: 2,
        },
        {
          label: '未知',
          value: -1,
        },
      ],
    },
  },
  {
    field: 'info.sound_ray',
    label: '声线地址',
    component: 'Input',
  },
  {
    field: 'info.blood_type',
    label: '血型',
    component: 'Select',
    componentProps: {
      options: [
        {
          label: 'A',
          value: 'A',
        },
        {
          label: 'B',
          value: 'B',
        },
        {
          label: 'O',
          value: 'O',
        },
        {
          label: 'AB',
          value: 'AB',
        },
      ],
    },
  },
  {
    field: 'info.duty',
    label: '职业',
    component: 'Input',
  },
  {
    field: 'info.birthday',
    label: '生日',
    component: 'DatePicker',
  },
  {
    field: 'info.alias',
    label: '别名',
    component: 'Input',
  },
  {
    field: 'info.intro',
    label: '资料履历',
    component: 'InputTextArea',
    componentProps: {
      autoSize: {
        minRows: 3,
        maxRows: 6,
      },
    },
    colProps: {
      span: 24,
    },
  },
];
