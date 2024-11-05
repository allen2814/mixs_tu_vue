import { BasicColumn } from '@/components/Table';

export interface GrowCardItem {
  icon: string;
  title: string;
  value: number;
  total: number;
  color: string;
  action: string;
}

export const growCardList: GrowCardItem[] = [
  {
    title: '访问数',
    icon: 'visit-count|svg',
    value: 2000,
    total: 120000,
    color: 'green',
    action: '月',
  },
  {
    title: '成交额',
    icon: 'total-sales|svg',
    value: 20000,
    total: 500000,
    color: 'blue',
    action: '月',
  },
  {
    title: '下载数',
    icon: 'download-count|svg',
    value: 8000,
    total: 120000,
    color: 'orange',
    action: '周',
  },
  {
    title: '成交数',
    icon: 'transaction|svg',
    value: 5000,
    total: 50000,
    color: 'purple',
    action: '年',
  },
];

export const columns: BasicColumn[] = [
  {
    dataIndex: 'date',
    title: '日期',
    slots: { customRender: 'albumRender' },
  },
  {
    dataIndex: 'svip_total',
    title: 'SVIP增',
    sortDirections: ['descend'],
  },
  {
    dataIndex: 'svip_cancel',
    title: 'SVIP失',
    sortDirections: ['descend'],
    slots: { customRender: 'heatValueRender' },
  },
  {
    dataIndex: 'svip_retention',
    title: 'SVIP存',
    sortDirections: ['descend'],
  },
  {
    dataIndex: 'vip_total',
    title: 'VIP增',
    sortDirections: ['descend'],
  },
  {
    dataIndex: 'vip_cancel',
    title: 'VIP失',
    sortDirections: ['descend'],
    slots: { customRender: 'heatValueRender' },
  },
  {
    dataIndex: 'vip_retention',
    title: 'VIP存',
    sortDirections: ['descend'],
  },
];
