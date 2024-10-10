import { BasicColumn, FormSchema } from '@/components/Table';
import { h, reactive } from 'vue';
import { Badge, Switch } from 'ant-design-vue';
import { useMessage } from '@/hooks/web/useMessage';
import { changeComment } from '@/api/social/story_comment';
import { debounce } from 'lodash-es';
import { listUser } from '@/api/user/user';
import { getStoryList } from '@/api/social/story';
import { usePermission } from '@/hooks/web/usePermission';

const { hasPermission } = usePermission();
export const columns: BasicColumn[] = [
  {
    dataIndex: ['story', 'title'],
    title: '文章',
    fixed: 'left',
  },
  {
    dataIndex: 'user',
    title: '用户',
    width: 180,
  },
  {
    dataIndex: 'created_at',
    title: '时间',
    width: 150,
  },
  {
    dataIndex: 'content',
    title: '内容',
    ellipsis: false,
  },
  {
    dataIndex: 'is_fake',
    title: '来源',
    width: 100,
    customRender: ({ value }) => {
      const color = value === 1 ? 'red' : 'green';
      const texts = value === 1 ? '虚拟' : '真实';
      return h(Badge, { color: color, text: texts });
    },
  },
  {
    dataIndex: 'is_filter_content',
    title: '过滤',
    width: 80,
    auth: 'social:story:comment:update',
    helpMessage: '开启后将过滤敏感词后展示',
    customRender: ({ record }) => {
      if (!Reflect.has(record, 'pendingFilter')) {
        record.pendingFilter = false;
      }
      return h(Switch, {
        checked: record.is_filter_content,
        checkedValue: 1,
        unCheckedValue: 0,
        loading: record.pendingFilter,
        // @ts-ignore
        onChange(checked: number) {
          record.pendingFilter = true;
          const { createMessage } = useMessage();
          changeComment(record.user_story_comment_id, checked, 'is_filter_content')
            .then(() => {
              record.is_filter_content = checked;
              createMessage.success(`已成功修改过滤状态`);
            })
            .catch(() => {
              createMessage.error('修改过滤状态失败');
            })
            .finally(() => {
              record.pendingFilter = false;
            });
        },
      });
    },
  },
  {
    dataIndex: 'is_recom',
    title: '推荐',
    width: 80,
    helpMessage: '开启后评论推荐',
    auth: 'social:story:comment:update',
    customRender: ({ record }) => {
      if (!Reflect.has(record, 'pendingRecom')) {
        record.pendingRecom = false;
      }
      return h(Switch, {
        checked: record.is_recom,
        checkedValue: 1,
        unCheckedValue: 0,
        loading: record.pendingRecom,
        // @ts-ignore
        onChange(checked: number) {
          record.pendingRecom = true;
          const { createMessage } = useMessage();
          changeComment(record.user_story_comment_id, checked, 'is_recom')
            .then(() => {
              record.is_recom = checked;
              createMessage.success(`已成功修改状态`);
            })
            .catch(() => {
              createMessage.error('修改失败');
            })
            .finally(() => {
              record.pendingRecom = false;
            });
        },
      });
    },
  },
  {
    dataIndex: 'is_top',
    title: '置顶',
    width: 80,
    auth: 'social:story:comment:update',
    helpMessage: '开启后评论置顶',
    customRender: ({ record }) => {
      if (!Reflect.has(record, 'pendingTop')) {
        record.pendingTop = false;
      }
      return h(Switch, {
        checked: record.is_top,
        checkedValue: 1,
        unCheckedValue: 0,
        loading: record.pendingTop,
        // @ts-ignore
        onChange(checked: number) {
          record.pendingTop = true;
          const { createMessage } = useMessage();
          changeComment(record.user_story_comment_id, checked, 'is_top')
            .then(() => {
              record.is_top = checked;
              createMessage.success(`已成功修改状态`);
            })
            .catch(() => {
              createMessage.error('修改失败');
            })
            .finally(() => {
              record.pendingTop = false;
            });
        },
      });
    },
  },
];

export const searchSchemas: FormSchema[] = [
  {
    field: 'user_story_id',
    label: '文章',
    component: 'ApiSelect',
    componentProps: () => {
      const searchAdver = reactive({
        search_key: '',
      });
      return {
        api: getStoryList,
        resultField: 'items',
        labelField: 'title',
        valueField: 'user_story_id',
        immediate: true,
        showSearch: true,
        params: searchAdver,
        filterOption: false,
        onSearch: debounce((e) => {
          searchAdver.search_key = e;
        }, 500),
      };
    },
  },
  {
    field: 'user_id',
    label: '用户',
    component: 'ApiSelect',
    ifShow: hasPermission('user:user:index'),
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
    field: 'is_fake',
    label: '评论来源',
    component: 'Select',
    componentProps: () => {
      return {
        options: [
          {
            label: '真实',
            value: 0,
          },
          {
            label: '虚拟',
            value: 1,
          },
        ],
      };
    },
  },
];
