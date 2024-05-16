import { BasicColumn } from '@/components/Table';
import { h } from 'vue';
import { Image } from 'ant-design-vue';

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
    title: '是否删除',
    dataIndex: 'is_delete',
  },
  {
    title: '昵称',
    dataIndex: ['info', 'nickname'],
  },
  {
    title: '头像',
    dataIndex: ['info', 'avatar'],
    customRender: ({ value }) => {
      return h(Image, {
        src: value,
        height: 90,
        previewMask: value,
        fallback: 'https://rabbit-u.oss-cn-hangzhou.aliyuncs.com/common/empty.png',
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
