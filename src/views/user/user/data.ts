import { BasicColumn } from '@/components/Table';
import { h } from 'vue';
import { Tag } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'user_id',
    title: 'ID',
    width: 80,
  },
  {
    dataIndex: ['info', 'nickname'],
    title: '昵称',
  },
  {
    dataIndex: ['info', 'avatar'],
    title: '头像',
  },
  {
    dataIndex: ['info', 'egold'],
    title: '币',
    customRender: ({ value }) => {
      //value取整数
      value = value.toString().split('.')[0];
      return value ? value : 0;
    },
  },
  {
    dataIndex: ['yp', 'num'],
    title: '月票数',
    customRender: ({ value }) => {
      return value ? value : 0;
    },
  },
  {
    dataIndex: 'coupon',
    title: '券',
    customRender: ({ value }) => {
      //value取整数
      value = value.toString().split('.')[0];
      return value ? value : 0;
    },
  },
  {
    dataIndex: 'status',
    title: '状态',
    width: 180,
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
    dataIndex: 'created_at',
    title: '创建时间',
    width: 150,
  },
];
