import { BasicColumn } from '@/components/Table';
import { h } from 'vue';
import { Tag } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'url',
    title: '预览',
  },
  {
    dataIndex: 'object_name',
    title: '文件名',
  },
  {
    dataIndex: 'origin_name',
    title: '原文件名',
  },
  {
    dataIndex: 'storage_mode',
    title: '存储方式',
    customRender: ({ value }) => {
      const mode = { 1: '本地存储', 3: '七牛云', 2: '阿里云', 4: '腾讯云' };
      const color = { 1: '#1890ff', 2: '#f50', 3: '#87d068', 4: '#2db7f5' };
      const text = mode[value];
      return h(Tag, { color: color[value] }, () => text);
    },
  },
  {
    dataIndex: 'mime_type',
    title: '文件类型',
  },
  {
    dataIndex: 'storage_path',
    title: '存储路径',
  },
  {
    dataIndex: 'size_info',
    title: '文件大小',
  },
  {
    dataIndex: 'created_at',
    title: '创建时间',
  },
];
