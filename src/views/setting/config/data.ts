import { BasicColumn, FormSchema } from '@/components/Table';
import { Tag } from 'ant-design-vue';
import { h } from 'vue';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'name',
    title: '导出任务名',
  },
  {
    dataIndex: 'file_status',
    title: '导出状态',
    customRender: ({ value }) => {
      const text = {
        1: '正在导出',
        2: '导出成功',
        3: '导出失败',
      };
      const color = {
        1: '#ffc53d',
        2: '#88cb7f',
        3: '#ff4d4f',
      };
      return h(Tag, { color: color[value] }, () => text[value]);
    },
  },
  {
    dataIndex: 'created_at',
    title: '导出时间',
  },
  {
    dataIndex: 'file_size',
    title: '文件大小',
  },
  {
    dataIndex: 'file_name',
    title: '文件名',
    width: 300,
  },
];

export const searchSchemas: FormSchema[] = [
  {
    field: 'keyword',
    label: '导出任务名',
    component: 'Input',
  },
];
