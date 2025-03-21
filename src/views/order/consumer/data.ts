import { BasicColumn, FormSchema } from '@/components/Table';

export const columns: BasicColumn[] = [
  {
    title: '日期',
    dataIndex: 'date',
    sorter: true,
    fixed: 'left',
  },
  {
    title: '新增用户数',
    dataIndex: 'new_users',
    // sorter: true,
    // sortDirections: ['descend'],
  },
  {
    title: '新增付费用户数',
    dataIndex: 'pay_users',
    // sorter: true,
    // sortDirections: ['descend'],
  },
  {
    title: '24小时付费转化率',
    dataIndex: 'rate_1',
    // sorter: true,
    // sortDirections: ['descend'],
    slots: { customRender: 'rateRender' },
  },
  {
    title: '72小时付费转化率',
    dataIndex: 'rate_3',
    // sorter: true,
    // sortDirections: ['descend'],
    slots: { customRender: 'rateRender' },
  },
  {
    title: '7日付费转化率',
    dataIndex: 'rate_7',
    // sorter: true,
    // sortDirections: ['descend'],
    slots: { customRender: 'rateRender' },
  },
  {
    title: '30日付费转化率',
    dataIndex: 'rate_30',
    // sorter: true,
    // sortDirections: ['descend'],
    slots: { customRender: 'rateRender' },
  },
  {
    title: '90日付费转化率',
    dataIndex: 'rate_90',
    // sorter: true,
    // sortDirections: ['descend'],
    slots: { customRender: 'rateRender' },
  },
  {
    title: '活跃用户数',
    dataIndex: 'active_users',
  },
  {
    title: '启动次数',
    dataIndex: 'launches',
  },
  {
    dataIndex: 'total_users',
    title: '总用户数',
  },
  {
    title: '订单数',
    dataIndex: 'pay_orders',
    slots: { customRender: 'pay_orders' },
  },
  {
    title: '订单金额',
    dataIndex: 'pay_amount',
    slots: { customRender: 'pay_amount' },
  },
  {
    title: '设备来源',
    dataIndex: 'origin',
    slots: {
      customRender: 'origin',
    },
  },
];

export const monthColumns: BasicColumn[] = [
  {
    title: '日期',
    dataIndex: 'date',
    sorter: true,
    fixed: 'left',
  },
  {
    title: '新增用户数',
    dataIndex: 'new_users',
    // sorter: true,
    // sortDirections: ['descend'],
  },
  {
    title: '新增付费用户数',
    dataIndex: 'pay_users',
    // sorter: true,
    // sortDirections: ['descend'],
  },
  {
    title: '活跃用户数',
    dataIndex: 'active_users',
  },
  {
    title: '订单数',
    dataIndex: 'pay_orders',
  },
  {
    title: '订单金额',
    dataIndex: 'pay_amount',
    customRender: ({ value }) => {
      return (value / 100).toFixed(2);
    },
  },
];

export const searchSchemas: FormSchema[] = [
  {
    field: 'date',
    label: '日期',
    component: 'RangePicker',
    componentProps: {
      valueFormat: 'YYYY-MM',
      picker: 'month',
    },
  },
];
