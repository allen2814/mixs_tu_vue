import { BasicColumn } from '@/components/Table';
import { h } from 'vue';
import { Tag } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'image_url',
    title: 'CV图',
    width: 150,
  },
  {
    dataIndex: 'cv_id',
    title: '关联CV',
    width: 180,
    customRender: ({ record }) => {
      return record.cv_name;
    },
  },
  {
    dataIndex: 'album_ids',
    title: '关联剧集',
    customRender: ({ record }) => {
      return record.album_name.join('，');
    },
  },
  {
    dataIndex: 'status',
    title: '状态',
    width: 120,
    customRender: ({ value }) => {
      const origin = value === 1;
      const title = origin ? '正常' : '禁用';
      const color = origin ? '#c3d825' : '#00a497';
      return h(Tag, { color }, () => title);
    },
  },
  {
    dataIndex: 'sort',
    title: '排序',
    width: 120,
  },
  {
    dataIndex: 'start_time',
    title: '生效时间',
    width: 180,
  },
  {
    dataIndex: 'end_time',
    title: '失效时间',
    width: 180,
  },
];
