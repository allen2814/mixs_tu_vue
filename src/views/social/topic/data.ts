import { topicReview } from '@/api/social/topic';
import { BasicColumn } from '@/components/Table';
import { message, Switch } from 'ant-design-vue';
import { h } from 'vue';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'title',
    title: '标题',
    ellipsis: false,
    width: 150,
  },
  {
    title: '封面图',
    dataIndex: 'photo',
    width: 100,
  },
  {
    dataIndex: 'content',
    title: '内容',
  },
  {
    dataIndex: 'type_id',
    title: '话题类型',
    width: 80,
    customRender: ({ record }) => {
      const type = { '1': '纯故事', '2': '纯剧集', '3': '纯笔记', '4': '带绑定的笔记' }[
        record?.type_id
      ];
      return h('span', {}, type);
    },
  },
  {
    dataIndex: 'is_hot',
    title: '是否热门',
    width: 100,
    customRender: ({ record }) => {
      const type = { '1': '热门', '0': '普通' }[record?.is_hot];
      return h('span', {}, type);
    },
  },
  {
    dataIndex: 'sort_order',
    title: '排序',
    width: 60,
  },
  {
    dataIndex: 'tags',
    title: '标签',
    width: 150,
  },
  {
    dataIndex: 'user_info',
    title: '用户',
    width: 150,
  },
  {
    dataIndex: 'is_draft',
    title: '是否草稿',
    width: 100,
    customRender: ({ record }) => {
      const type = { '0': '否', '1': '是' }[record?.is_draft];
      return h('span', {}, type);
    },
  },
  {
    dataIndex: 'created_at',
    title: '发表时间',
    width: 150,
  },
  {
    dataIndex: 'update_at',
    title: '更新时间',
    width: 120,
    defaultHidden: true,
  },
  {
    dataIndex: 'status',
    title: '状态',
    width: 120,
    auth: ['social:topic:update'],
    customRender: ({ record }) => {
      if (!Reflect.has(record, 'pendingStatus')) {
        record.pendingStatus = false;
      }
      return h(Switch, {
        checked: record.status,
        checkedChildren: '发布',
        unCheckedChildren: '待发布',
        checkedValue: 1,
        unCheckedValue: 0,
        loading: record.pendingStatus,
        //@ts-ignore
        onChange(checked: number) {
          record.pendingStatus = true;
          topicReview(record.social_topic_id, { status: checked })
            .then(() => {
              record.status = checked;
              message.success(`已成功修改状态`);
            })
            .catch(() => {
              message.error('修改状态失败');
            })
            .finally(() => {
              record.pendingStatus = false;
            });
        },
      });
    },
  },
];
