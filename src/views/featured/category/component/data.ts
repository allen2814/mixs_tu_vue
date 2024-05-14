import { BasicColumn } from '@/components/Table';
import { h } from 'vue';
import { Tag, Image } from 'ant-design-vue';

export const columns: BasicColumn[] = [
  {
    title: '所属分类',
    dataIndex: 'category_name',
  },
  {
    title: '关联剧集',
    dataIndex: 'album_name',
    ellipsis: false,
  },
  {
    title: '关联音频',
    dataIndex: 'sound_name',
    ellipsis: false,
  },
  {
    title: '图片',
    dataIndex: 'thumb_url',
    customRender: ({ record }) => {
      return h(Image, {
        src: record.thumb_url,
        height: 90,
        previewMask: record.thumb_url,
        fallback: 'https://rabbit-u.oss-cn-hangzhou.aliyuncs.com/common/empty.png',
      });
    },
  },
  {
    title: '排序',
    dataIndex: 'sort_order',
    width: 80,
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 100,
    customRender: ({ record }) => {
      const text = record.status === 1 ? '正常' : '关闭';
      const color = record.status === 1 ? 'green' : 'red';
      return h(Tag, { color }, () => text);
    },
  },
  {
    title: '备注',
    dataIndex: 'description',
    defaultHidden: true,
    ellipsis: true,
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    width: 180,
  },
];
