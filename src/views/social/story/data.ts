import { FormSchema } from '@/components/Table';
import { h, reactive } from 'vue';
import { Badge, message, Switch, Tag, Tooltip } from 'ant-design-vue';
import { changeStatus, changeSpread } from '@/api/social/story';
import { useMessage } from '@/hooks/web/useMessage';
import { debounce } from 'lodash-es';
import { copyrightStoryOriginGet } from '@/api/copyright/story';

export const columns = (platformType) => [
  {
    title: '书名',
    dataIndex: 'title',
    ellipsis: false,
  },
  {
    title: '推荐标语',
    dataIndex: 'recommend_title',
    ellipsis: false,
  },
  {
    title: '关键词',
    dataIndex: 'keywords',
  },
  {
    title: '作者',
    dataIndex: 'author',
    width: 130,
    customRender: ({ record }) => {
      return record.author?.nickname;
    },
  },
  {
    title: '封面图',
    dataIndex: 'cover_image',
    width: 120,
  },
  {
    title: '来源',
    dataIndex: 'source',
    customRender: ({ record }) => {
      if (!record.source) return '';
      return record.source?.name;
    },
  },
  {
    dataIndex: 'review',
    key: 'review',
    title: '审核状态',
    customRender: ({ value }) => {
      const textMap = {
        1: { title: '通过', color: 'success' },
        2: { title: '未通过', color: 'error' },
        3: { title: '审核中', color: 'warning' },
      };
      return h(Tag, { color: textMap?.[value]?.color }, () => textMap?.[value]?.title);
    },
  },
  {
    dataIndex: 'status',
    title: '上架状态',
    width: 80,
    auth: ['social:story:change_status'],
    customRender: ({ record }) => {
      if (!Reflect.has(record, 'pendingStatus')) {
        record.pendingStatus = false;
      }
      const tooltipTitle = platformType === '2' && record.review !== 1 ? '审核通过后即可上架' : '';
      return h(
        Tooltip,
        {
          title: tooltipTitle,
        },
        [
          h(Switch, {
            disabled: platformType === '2' && record.review !== 1,
            checked: record.status,
            checkedChildren: '上架',
            unCheckedChildren: '下架',
            checkedValue: 1,
            unCheckedValue: 0,
            loading: record.pendingStatus,
            //@ts-ignore
            onChange: async (checked: number) => {
              record.pendingStatus = true;
              try {
                await changeStatus(record.user_story_id, checked);
                record.status = checked;
                message.success(`已成功修改状态`);
              } catch (e) {
                message.error('修改状态失败');
              } finally {
                record.pendingStatus = false;
              }
            },
          }),
        ],
      );
    },
  },
  {
    dataIndex: 'spread_status',
    title: '是否推广',
    width: 120,
    auth: ['album:album:review', 'album:album:spread'],
    customRender: ({ record }) => {
      if (!Reflect.has(record, 'pendingStatus')) {
        record.pendingStatus = false;
      }
      return h(Switch, {
        checked: record.spread_status,
        checkedChildren: '是',
        unCheckedChildren: '否',
        checkedValue: 1,
        unCheckedValue: 2,
        loading: record.pendingStatus,
        //@ts-ignore
        onChange(checked: number) {
          record.pendingStatus = true;
          const { createMessage } = useMessage();
          changeSpread(record.user_story_id, checked)
            .then(() => {
              record.spread_status = checked;
              createMessage.success(`已成功修改状态`);
            })
            .catch(() => {
              createMessage.error('修改状态失败');
            })
            .finally(() => {
              record.pendingStatus = false;
            });
        },
      });
    },
  },
  {
    title: '简介',
    dataIndex: 'summary',
  },
  {
    title: 'VIP',
    dataIndex: 'is_vip',
    width: 80,
    customRender: ({ value }) => {
      const color = {
        '0': 'red',
        '1': 'green',
      };
      const text = {
        '0': '否',
        '1': '是',
      };
      return h(Badge, { color: color[value], text: text[value] });
    },
  },
  {
    title: '免费占比',
    dataIndex: 'free_length',
    width: 80,
    customRender: ({ value }) => {
      return Number(value).toFixed(0) + '%';
    },
  },
  {
    title: '热门',
    dataIndex: 'is_hot',
    width: 80,
    customRender: ({ value }) => {
      const color = {
        '0': 'red',
        '1': 'green',
      };
      const text = {
        '0': '否',
        '1': '是',
      };
      return h(Badge, { color: color[value], text: text[value] });
    },
  },
  {
    title: '抢先',
    dataIndex: 'ahead',
    width: 80,
    customRender: ({ value }) => {
      const color = {
        '0': 'red',
        '1': 'green',
      };
      const text = {
        '0': '否',
        '1': '是',
      };
      return h(Badge, { color: color[value], text: text[value] });
    },
  },
  {
    title: '排序',
    width: 120,
    dataIndex: 'sort_order',
    edit: true,
    editComponent: 'InputNumber',
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
    width: 150,
    defaultHidden: true,
  },
  {
    title: '更新时间',
    dataIndex: 'updated_at',
    defaultHidden: true,
    width: 150,
  },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'search_key',
    label: '书名',
    component: 'Input',
  },
  {
    field: 'author_name',
    label: '作者',
    component: 'Input',
  },
  {
    field: 'is_vip',
    label: 'VIP',
    component: 'Select',
    componentProps: {
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
    },
  },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    componentProps: {
      options: [
        { label: '发布', value: 1 },
        { label: '下架', value: 0 },
      ],
    },
  },
  {
    field: 'is_hot',
    label: '热门',
    component: 'Select',
    componentProps: {
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
    },
  },
  {
    field: 'ahead',
    label: '抢先',
    component: 'Select',
    componentProps: {
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
    },
  },
  {
    field: 'source_id',
    label: '来源',
    component: 'ApiSelect',
    componentProps: () => {
      const searchAdver = reactive({
        keyword: '',
      });
      return {
        api: copyrightStoryOriginGet,
        resultField: 'items',
        labelField: 'name',
        valueField: 'id',
        immediate: true,
        showSearch: true,
        params: searchAdver,
        filterOption: false,
        onSearch: debounce((e) => {
          searchAdver.keyword = e;
        }, 500),
      };
    },
  },
];

export const menuSchema: FormSchema[] = [
  {
    field: 'title',
    label: '标题',
    component: 'Input',
    required: true,
  },
  {
    field: 'sort',
    label: '排序',
    component: 'InputNumber',
    required: true,
  },
  {
    field: 'status',
    label: '状态',
    component: 'RadioGroup',
    componentProps: {
      options: [
        { label: '上架', value: 1 },
        { label: '下架', value: 2 },
      ],
    },
    required: true,
  },
  {
    field: 'is_free',
    label: '是否免费',
    component: 'RadioGroup',
    componentProps: {
      options: [
        { label: '免费', value: 1 },
        { label: '收费', value: 2 },
      ],
    },
    required: true,
  },
];
