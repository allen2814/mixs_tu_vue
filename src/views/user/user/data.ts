import { BasicColumn, FormSchema } from '@/components/Table';
import { h } from 'vue';
import { Avatar, Tag } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    dataIndex: ['user_id'],
    title: 'ID',
    width: 80,
  },
  {
    dataIndex: ['info', 'nickname'],
    title: '昵称',
  },
  {
    dataIndex: ['info', 'original_nickname'],
    title: '原昵称',
  },
  {
    dataIndex: ['restoreNickname'],
    title: '恢复',
  },
  {
    dataIndex: ['name'],
    title: '用户名',
  },
  {
    dataIndex: ['ip'],
    title: 'ip',
  },
  {
    dataIndex: ['info', 'avatar'],
    title: '头像',
    width: 150,
    customRender: ({ value }) => {
      const img = value ?? 'https://oss-api-user.zuidie.net/default-avatar.png';
      return h(Avatar, { src: img, size: 'small' });
    },
  },
  {
    dataIndex: ['info', 'egold'],
    title: '胡萝卜',
    width: 100,
    customRender: ({ value }) => {
      //value取整
      return Math.floor(value);
    },
  },
  {
    dataIndex: ['vip_days'],
    title: 'vip天数',
    width: 100,
    customRender: ({ value }) => {
      return value ? value : 0;
    },
  },
  {
    dataIndex: ['svip_days'],
    title: 'svip天数',
    width: 100,
    customRender: ({ value }) => {
      return value ? value : 0;
    },
  },
  {
    dataIndex: ['coupon'],
    title: '券',
    width: 100,
    defaultHidden: true,
    customRender: ({ value }) => {
      return value;
    },
  },
  {
    dataIndex: ['status'],
    title: '状态',
    width: 120,
    customRender: ({ value }) => {
      const title = {
        '1': '正常',
        '-1': '封禁',
        '-2': '注销',
        '0': '待审核',
      };
      const color = {
        '1': '#38b48b',
        '-1': '#e6b422',
        '-2': '#e60033',
        '0': '#bc64a4',
      };
      return h(Tag, { color: color[value] }, title[value]);
    },
  },
  {
    dataIndex: ['created_at'],
    title: '创建时间',
    width: 150,
  },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'user_id',
    label: '用户ID',
    component: 'InputNumber',
  },
  {
    field: 'nickname',
    label: '昵称',
    component: 'Input',
  },
  {
    field: 'name',
    label: '手机号',
    component: 'InputNumber',
  },
];
