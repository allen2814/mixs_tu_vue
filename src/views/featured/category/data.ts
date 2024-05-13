import { BasicColumn } from '@/components/Table';

export const columns: BasicColumn[] = [
  {
    title: '推荐位名称',
    dataIndex: 'name',
  },
  {
    title: '推荐位标识',
    dataIndex: 'sign',
  },
  {
    title: '排序',
    dataIndex: 'sort_order',
    width: 150,
  },
  {
    title: '图片宽高',
    dataIndex: 'size',
    customRender: ({ record }) => {
      return record.size.width + '/' + record.size.height;
    },
  },
];
