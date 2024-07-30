import { BasicColumn } from '@/components/Table';
import { h } from 'vue';
import { Avatar } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    dataIndex: ['user', 'nickname'],
    title: '用户',
  },
  {
    dataIndex: 'nickname',
    title: '名称',
  },
  {
    dataIndex: 'avatar',
    title: '头像',
    customRender: ({ value }) => {
      return h(Avatar, {
        src: value ?? 'http://backend.xiread.cn/uploadfile/20240519/650691531979632640.png',
        size: 'large',
      });
    },
  },
  {
    dataIndex: 'intro',
    title: '简介',
  },
  {
    dataIndex: 'created_at',
    title: '添加时间',
  },
];
