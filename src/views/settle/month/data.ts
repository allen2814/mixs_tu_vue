import { BasicColumn, FormSchema } from '@/components/Table';
import { reactive } from 'vue';
import { debounce } from 'lodash-es';
import { listUser } from '@/api/user/user';
import { formatNumber } from '@/utils/format';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'user',
    title: '用户',
    width: 220,
  },
  {
    dataIndex: 'order',
    title: '订单',
    width: 320,
  },
  {
    dataIndex: 'promotion_fee',
    title: '推广费',
    customRender: ({ value }) => {
      if (!value) return 0;
      return formatNumber(value, 100);
    },
    sorter: true,
  },
  {
    dataIndex: 'channel_fee',
    title: '渠道费',
    customRender: ({ value }) => {
      if (!value) return 0;
      return formatNumber(value, 100);
    },
    sorter: true,
  },
  {
    dataIndex: 'distributable_amount',
    title: '订单可分配金额',
    customRender: ({ value }) => {
      if (!value) return 0;
      return formatNumber(value, 100);
    },
    sorter: true,
  },
  {
    dataIndex: 'month',
    title: '日期',
  },
  {
    dataIndex: 'day_ratio',
    title: '月天数比例',
  },
  {
    dataIndex: 'income',
    title: '月分配收益',
    customRender: ({ value }) => {
      if (!value) return 0;
      return formatNumber(value, 100);
    },
    sorter: true,
  },
];

export const searchSchemas: FormSchema[] = [
  {
    field: 'order_sn',
    label: '订单号',
    component: 'Input',
  },
  {
    field: 'user_id',
    label: '用户',
    component: 'ApiSelect',
    componentProps: () => {
      const search = reactive({
        search_key: '',
      });
      return {
        api: listUser,
        resultField: 'items',
        labelField: 'lable',
        valueField: 'user_id',
        showSearch: true,
        params: search,
        immediate: false,
        filterOption: false,
        onSearch: debounce((e) => {
          search.search_key = e;
        }, 500),
      };
    },
  },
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
