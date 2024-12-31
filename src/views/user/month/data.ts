import { BasicColumn, FormSchema } from '@/components/Table';
import dayjs from 'dayjs';
import { h, reactive } from 'vue';
import { Tag } from 'ant-design-vue';
import { debounce } from 'lodash-es';
import { listUser } from '@/api/user/user';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'user_info',
    title: '用户信息',
  },
  {
    dataIndex: 'created_at',
    title: '购买时间',
    sorter: true,
    defaultSortOrder: 'descend',
  },
  {
    dataIndex: 'start_date',
    title: '开始时间',
    defaultHidden: true,
    customRender: ({ value }) => {
      if (value) {
        return dayjs.unix(value).format('YYYY-MM-DD HH:mm:ss');
      }
    },
  },
  {
    dataIndex: 'end_date',
    title: '到期时间',
    sorter: true,
    customRender: ({ value }) => {
      if (value) {
        return dayjs.unix(value).format('YYYY-MM-DD HH:mm:ss');
      }
    },
  },
  {
    dataIndex: 'month_time',
    title: '剩余天数',
    customRender: ({ value }) => {
      return value + '天';
    },
  },
  {
    dataIndex: 'type',
    title: '包月类型',
    customRender: ({ value }) => {
      const color = { 1: '#d3a243', 2: '#b8d200', 3: '#00a497', 4: '#ee827c' };
      const text = { 1: '普通包月', 2: '连续包月', 3: 'SVIP普通包月', 4: 'SVIP连续包月' };
      return h(Tag, { color: color[value] }, () => text[value]);
    },
  },
  {
    title: '开通方式',
    dataIndex: 'recharge_type',
    customRender: ({ value }) => {
      const text = {
        1: '微信',
        3: '支付宝',
        4: '苹果内购',
        5: '虚拟赠送',
        6: '兑换',
      };
      const color = {
        1: 'green',
        3: 'blue',
        4: 'purple',
        5: 'orange',
        6: 'black',
      };
      return h(Tag, { color: color[value] }, () => text[value]);
    },
  },
  {
    dataIndex: 'updated_at',
    title: '更新时间',
  },
];

export const searchSchemas: FormSchema[] = [
  {
    field: 'user_id',
    label: '用户ID',
    component: 'InputNumber',
  },
  {
    field: 'user_id_name',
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
    field: 'recharge_type',
    label: '开通方式',
    component: 'Select',
    componentProps: () => {
      return {
        options: [
          {
            label: '微信',
            value: 1,
          },
          {
            label: '支付宝',
            value: 3,
          },
          {
            label: '苹果内购',
            value: 4,
          },
          {
            label: '虚拟赠送',
            value: 5,
          },
        ],
      };
    },
  },
  {
    label: '开通类型',
    field: 'type',
    component: 'Select',
    componentProps: () => {
      return {
        options: [
          {
            label: '真实',
            value: 1,
          },
          {
            label: '虚拟',
            value: 2,
          },
          {
            label: '兑换',
            value: 3,
          },
        ],
      };
    },
  },
  {
    label: '包月类型',
    field: 'month_type',
    component: 'Select',
    componentProps: () => {
      return {
        options: [
          {
            label: '普通包月',
            value: 1,
          },
          {
            label: '连续包月',
            value: 2,
          },
          {
            label: 'SVIP普通包月',
            value: 3,
          },
          {
            label: 'SVIP连续包月',
            value: 4,
          },
        ],
      };
    },
  },
];
