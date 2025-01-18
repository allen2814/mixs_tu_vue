import { BasicColumn, FormSchema } from '@/components/Table';

export const columns: BasicColumn[] = [
  {
    title: '剧集ID',
    dataIndex: 'album_id',
    customRender: ({ record }) => {
      if (!record.info) return null;
      return record.info.album_id;
    },
  },
  {
    title: '剧集名称',
    dataIndex: 'name',
    customRender: ({ record }) => {
      if (!record.info) return null;
      return record.info.name;
    },
  },
  {
    title: '总别名',
    dataIndex: 'spread_count',
  },
  {
    title: '未使用别名',
    dataIndex: 'spread_unUse_count',
  },
  {
    title: '已使用别名',
    dataIndex: 'spread_use_count',
  },
];

export const searchSchemas: FormSchema[] = [
  {
    field: 'album_name',
    label: '剧集名',
    component: 'Input',
  },
];
