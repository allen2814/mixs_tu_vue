import { BasicColumn, FormSchema } from '@/components/Table';
import { reactive } from 'vue';
import { debounce } from 'lodash-es';
import { listUser } from '@/api/user/user';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'user',
    title: '用户',
  },
  {
    dataIndex: 'order',
    title: '订单',
  },
  {
    dataIndex: 'a',
    title: '推广费',
  },
  {
    dataIndex: 'b',
    title: '渠道费',
  },
  {
    dataIndex: 'c',
    title: '订单可分配金额',
  },
  {
    dataIndex: 'd',
    title: '日期',
  },
  {
    dataIndex: 'e',
    title: '月天数比例',
  },
  {
    dataIndex: 'f',
    title: '月分配收益',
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
      valueFormat: 'YYYY-MM-DD',
    },
  },
];
