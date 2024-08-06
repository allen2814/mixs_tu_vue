import { BasicColumn } from '@/components/Table';
import { Badge } from 'ant-design-vue';
import { h } from 'vue';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'build_number',
    title: '构建号',
    width: 150,
  },
  {
    dataIndex: 'version',
    title: '版本号',
    width: 150,
  },
  {
    dataIndex: 'url',
    title: '下载地址',
  },
  {
    dataIndex: 'update_log',
    title: '更新日志',
    ellipsis: false,
  },
  {
    dataIndex: 'update_time',
    title: '更新时间',
    width: 150,
  },
  {
    dataIndex: 'app_type',
    title: '应用类型',
    width: 150,
    customRender: ({ value }) => {
      const color = value === 1 ? 'red' : 'green';
      const texts = value === 1 ? 'Android' : 'Ios';
      return h(Badge, { color: color, text: texts });
    },
  },
  {
    dataIndex: 'salt',
    title: '文件MD5值',
    width: 280,
    ellipsis: false,
  },
];
