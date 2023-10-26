import { BasicColumn, FormSchema } from '@/components/Table';
import { audioList } from '@/api/audio/novel';
import { computed, ref, unref, watch } from 'vue';
import { userList } from '@/api/user/user';

const articlename = ref();
const userKey = ref();
const searchUser = ref();

const searchParams = computed(() => {
  return { articlename: unref(articlename), bookType: 3, pageSize: 10 };
});
/*const searchUser = computed(() => {
  return { keyword: unref(userKey), pageSize: 10 };
});*/
watch(userKey, (key) => {
  searchUser.value = { keyword: unref(key), pageSize: 10 };
});

export const search: FormSchema[] = [
  {
    field: 'article_id',
    label: '关联短播剧',
    component: 'ApiCascader',
    componentProps: {
      api: audioList,
      asyncFetchParamKey: 'pid',
      resultField: 'items',
      labelField: 'articlename',
      valueField: 'articleid',
      showSearch: true,
      initFetchParams: searchParams,
      isLeaf: () => {
        return true;
      },
      onSearch: (e) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          articlename.value = e;
        }, 400);
      },
    },
  },
  {
    field: 'promotion_user_id',
    label: '绑定用户',
    component: 'ApiCascader',
    componentProps: {
      api: userList,
      asyncFetchParamKey: 'pid',
      resultField: 'items',
      labelField: 'nickname',
      valueField: 'userid',
      showSearch: true,
      initFetchParams: searchUser.value,
      isLeaf: () => {
        return true;
      },
      onSearch: (e) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          userKey.value = e;
        }, 400);
      },
    },
  },
  {
    field: 'keyword',
    label: '关键词',
    component: 'Input',
  },
];
export const tableColumns: BasicColumn[] = [
  {
    title: '关联短播剧',
    dataIndex: ['novel', 'articlename'],
    ellipsis: false,
  },
  {
    title: '绑定用户',
    dataIndex: ['user', 'nickname'],
  },
  {
    title: '关键词',
    dataIndex: 'keyword',
  },
  {
    title: '分成比例/%',
    dataIndex: 'promotion_cost_ratio',
    width: '100px',
    customRender: ({ value }) => {
      return value * 100;
    },
  },
  {
    title: '推广成本/元',
    width: '100px',
    dataIndex: 'promotion_cost_money',
    customRender: ({ value }) => {
      return (value / 100).toFixed(2);
    },
  },
  {
    title: '渠道费率/%',
    width: '100px',
    dataIndex: 'promotion_fee_ratio',
    customRender: ({ value }) => {
      return value * 100;
    },
  },
  {
    title: '创建时间',
    width: '150px',
    dataIndex: 'created_at',
  },
  {
    title: '更新时间',
    width: '150px',
    dataIndex: 'updated_at',
    defaultHidden: true,
  },
];

let timeoutId;
export const Schemas: FormSchema[] = [
  {
    field: 'article_id',
    label: '关联短播剧',
    required: true,
    component: 'ApiCascader',
    componentProps: {
      api: audioList,
      asyncFetchParamKey: 'pid',
      resultField: 'items',
      labelField: 'articlename',
      valueField: 'articleid',
      showSearch: true,
      initFetchParams: searchParams,
      isLeaf: () => {
        return true;
      },
      onSearch: (e) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          articlename.value = e;
        }, 400);
      },
    },
  },
  {
    field: 'promotion_user_id',
    label: '绑定用户',
    required: true,
    component: 'ApiCascader',
    componentProps: {
      api: userList,
      resultField: 'items',
      labelField: 'valuelable',
      valueField: 'userid',
      showSearch: true,
      initFetchParams: searchUser,
      isLeaf: () => {
        return true;
      },
      onSearch: (e) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          userKey.value = e;
        }, 400);
      },
    },
  },
  {
    field: 'keyword',
    label: '关键词',
    required: true,
    component: 'Input',
  },
  {
    field: 'promotion_cost_ratio',
    label: '分成比例',
    component: 'InputNumber',
    defaultValue: 30,
    componentProps: {
      addonAfter: '%',
    },
  },
  {
    field: 'promotion_cost_money',
    label: '推广成本',
    component: 'InputNumber',
    defaultValue: 0,
    componentProps: {
      addonAfter: '元',
    },
  },
  {
    field: 'promotion_fee_ratio',
    label: '渠道费率',
    component: 'InputNumber',
    defaultValue: 1,
    componentProps: {
      addonAfter: '%',
    },
  },
];
