import { BasicColumn } from '@/components/Table';
import { h } from 'vue';
import { Image } from 'ant-design-vue';
import { formatToDateTime } from '@/utils/dateUtil';

export const keyMap = {
  total_click_user: '/read/stat/click',
  total_vip_user: '/read/stat/vip/click',
  total_svip_user: '/read/stat/svip/click',
  favorites_total: '/favorites/stat/list',
  good_total: '/good/stat/list',
};
export const columns: BasicColumn[] = [
  {
    title: '故事名',
    dataIndex: 'title',
  },
  {
    title: '封面',
    dataIndex: 'cover_image',
    customRender: ({ value }) => {
      return h(Image, {
        src: value,
        height: 60,
        width: 60,
        fallback: 'https://rabbit-u.oss-cn-hangzhou.aliyuncs.com/common/empty.png',
      });
    },
  },
  {
    title: '点击量',
    dataIndex: 'total_click',
    sorter: {
      compare: (a, b) => a.total_click - b.total_click,
    },
  },
  {
    title: '点击用户',
    dataIndex: 'total_click_user',
    sorter: {
      compare: (a, b) => a.total_user_count - b.total_user_count,
    },
  },
  {
    title: 'vip用户',
    dataIndex: 'total_vip_user',
    sorter: {
      compare: (a, b) => a.total_vip_user - b.total_click_vip_user,
    },
  },
  {
    title: 'svip用户',
    dataIndex: 'total_svip_user',
    sorter: {
      compare: (a, b) => a.total_svip_user - b.total_svip_user,
    },
  },
  {
    title: '点赞用户',
    dataIndex: 'good_total',
    sorter: {
      compare: (a, b) => a.total_follow_count - b.total_follow_count,
    },
  },
  {
    title: '收藏用户',
    dataIndex: 'favorites_total',
    sorter: {
      compare: (a, b) => a.total_follow_count - b.total_follow_count,
    },
  },
];
export const goodsColumns: BasicColumn[] = [
  {
    title: '用户',
    dataIndex: 'user_info',
    slots: {
      customRender: 'userInfoRender',
    },
  },
];
export const favoritesColumns: BasicColumn[] = [
  ...goodsColumns,
  {
    title: '收藏时间',
    dataIndex: 'favorite_time',
    customRender: ({ value }) => {
      console.log(value);

      return formatToDateTime(value * 1000);
    },
  },
];
export const userColumns: BasicColumn[] = [
  ...goodsColumns,
  {
    title: '阅读时间',
    dataIndex: 'created_at',
  },
];
