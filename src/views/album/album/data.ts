import { FormSchema } from '@/components/Table';
import { h } from 'vue';
import { Switch, Tag, Tooltip } from 'ant-design-vue';
import { useMessage } from '@/hooks/web/useMessage';
import { changeSpread, changeStatus, updateAutoClick } from '@/api/album/album';
import { listSort } from '@/api/album/sort';

export const columns = (platformType) => [
  {
    dataIndex: 'album_id',
    title: '剧集ID',
    width: 80,
  },
  {
    dataIndex: 'name',
    ellipsis: false,
    title: '剧集名',
  },
  {
    title: '主役',
    dataIndex: ['cv_info'],
    ellipsis: true,
  },
  {
    dataIndex: ['info', 'alias'],
    title: '别名',
    defaultHidden: true,
  },
  {
    dataIndex: ['info', 'cover'],
    title: '封面',
    width: 80,
  },
  {
    dataIndex: ['info', 'tags'],
    title: '标签',
  },
  {
    dataIndex: ['info', 'status'],
    title: '剧集状态',
    width: 120,
    customRender: ({ value }) => {
      const origin = value === 1;
      const title = origin ? '已完结' : '连载中';
      const color = origin ? '#c3d825' : '#00a497';
      return h(Tag, { color }, () => title);
    },
  },
  {
    dataIndex: ['info', 'origin'],
    title: '创作类型',
    width: 120,
    customRender: ({ value }) => {
      const origin = value === 1;
      const title = origin ? '原创' : '转载';
      const color = origin ? '#3eb370' : '#c7dc68';
      return h(Tag, { color }, () => title);
    },
  },
  {
    dataIndex: ['info', 'series_type'],
    title: '系列类型',
    width: 120,
    customRender: ({ value }) => {
      const title = value === 1 ? '全一季' : value === 2 ? '全一期' : '多季';
      const color = value === 1 ? '#98d98e' : value === 2 ? '#c3d825' : '#c7dc68';
      return h(Tag, { color }, () => title);
    },
  },
  {
    dataIndex: ['review'],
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
    ifShow: platformType === '2',
  },
  {
    dataIndex: ['status'],
    title: '上架状态',
    width: 120,
    auth: ['album:album:change_status'],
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
            onChange(checked: number) {
              record.pendingStatus = true;
              const { createMessage } = useMessage();
              changeStatus(record.album_id, checked)
                .then(() => {
                  record.status = checked;
                  createMessage.success(`已成功修改状态`);
                })
                .catch(() => {
                  createMessage.error('修改状态失败');
                })
                .finally(() => {
                  record.pendingStatus = false;
                });
            },
          }),
        ],
      );
    },
  },
  {
    dataIndex: ['spread_status'],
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
          changeSpread(record.album_id, checked)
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
    dataIndex: ['auto_click'],
    title: '跑量开关',
    width: 120,
    auth: ['album:album:auto_click'],
    customRender: ({ record }) => {
      if (!Reflect.has(record, 'pendingClick')) {
        record.pendingClick = false;
      }
      return h(Switch, {
        checked: record.auto_click,
        checkedChildren: '开启',
        unCheckedChildren: '关闭',
        checkedValue: 1,
        unCheckedValue: 2,
        loading: record.pendingClick,
        //@ts-ignore
        onChange(checked: number) {
          record.pendingClick = true;
          const { createMessage } = useMessage();
          updateAutoClick(record.album_id, checked)
            .then(() => {
              record.auto_click = checked;
            })
            .catch(() => {
              createMessage.error('修改状态失败');
            })
            .finally(() => {
              record.pendingClick = false;
            });
        },
      });
    },
  },
  {
    dataIndex: ['publish_at'],
    title: '发布时间',
    width: 150,
  },
  {
    dataIndex: ['info', 'created_at'],
    title: '创建时间',
    width: 150,
  },
  {
    dataIndex: ['info', 'updated_at'],
    title: '更新时间',
    defaultHidden: true,
    width: 150,
  },
];

export const searchSchemas: FormSchema[] = [
  {
    field: 'keyword',
    label: '搜索词',
    component: 'Input',
  },
  {
    field: 'is_vip',
    label: '是否付费',
    component: 'Select',
    componentProps: {
      options: [
        {
          label: '付费',
          value: 1,
        },
        {
          label: '免费',
          value: 0,
        },
      ],
    },
  },
  {
    field: 'album_sort_id',
    label: '剧集分类',
    component: 'ApiTreeSelect',
    componentProps: {
      api: listSort,
      labelField: 'name',
      valueField: 'id',
    },
  },
  {
    field: 'status',
    label: '上架状态',
    component: 'Select',
    componentProps: {
      options: [
        {
          label: '上架',
          value: 1,
        },
        {
          label: '下架',
          value: 0,
        },
      ],
    },
  },
  {
    label: '系列类型',
    field: 'series_type',
    component: 'Select',
    componentProps: {
      options: [
        {
          label: '全一季',
          value: 1,
        },
        {
          label: '全一期',
          value: 2,
        },
        {
          label: '多季',
          value: 3,
        },
      ],
    },
  },
];
