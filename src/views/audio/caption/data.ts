import { BasicColumn, FormSchema } from '@/components/Table';
import { h } from 'vue';
import { Badge, Switch, Tag } from 'ant-design-vue';
import { useMessage } from '@/hooks/web/useMessage';
import { changeStatus } from '@/api/audio/caption';
import dayjs, { Dayjs } from 'dayjs';

export const columns: BasicColumn[] = [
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
    dataIndex: 'position',
    title: '弹幕位置/秒',
    width: 100,
  },
  {
    dataIndex: 'content',
    title: '内容',
    ellipsis: false,
  },
  {
    dataIndex: ['chapter', 'name'],
    title: '章节',
    width: 180,
  },
  {
    dataIndex: 'status',
    title: '展示',
    helpMessage: '开启后将展示给用户',
    width: 100,
    customRender: ({ record, column }) => {
      if (!Reflect.has(record, 'pendingStatus')) {
        record.pendingStatus = false;
      }
      return h(Switch, {
        checked: record.status,
        checkedValue: 2,
        unCheckedValue: 1,
        loading: record.pendingStatus,
        onChange(checked: number) {
          record.pendingStatus = true;
          const { createMessage } = useMessage();
          changeStatus(record.novel_audio_captions_id, checked, column.dataIndex)
            .then(() => {
              record.status = checked;
              createMessage.success(`已成功修改展示状态`);
            })
            .catch(() => {
              createMessage.error('修改展示状态失败');
            })
            .finally(() => {
              record.pendingStatus = false;
            });
        },
      });
    },
  },
];

export const Schemas: FormSchema[] = [
  {
    field: 'article_id',
    label: '短播剧',
    component: 'Input',
    show: false,
  },
  {
    field: 'chapter_id',
    label: '评论章节',
    component: 'Cascader',
    required: true,
  },
  {
    field: 'is_fake',
    label: '虚拟评价',
    component: 'Input',
    defaultValue: 1,
    required: true,
    show: false,
  },
  {
    label: '评论时间',
    field: 'date_type',
    component: 'RadioGroup',
    defaultValue: '1',
    required: true,
    componentProps: {
      options: [
        {
          label: '随机',
          value: '1',
        },
        {
          label: '当前时间',
          value: '2',
        },
        {
          label: '指定时间',
          value: '3',
        },
      ],
    },
  },
  {
    label: '选择时间',
    field: 'date',
    component: 'DatePicker',
    required: true,
    componentProps: {
      showTime: true,
      disabledDate: (current: Dayjs) => {
        return current && current > dayjs();
      },
    },
    ifShow: ({ values }) => {
      return values.date_type === '3';
    },
  },
  {
    label: '评论内容',
    field: 'content',
    component: 'InputTextArea',
    required: true,
    componentProps: {
      showCount: true,
      maxlength: 200,
      autoSize: true,
    },
  },
  {
    label: '审核',
    field: 'status',
    component: 'RadioGroup',
    defaultValue: 0,
    required: true,
    componentProps: {
      options: [
        {
          label: '待审核',
          value: 0,
        },
        {
          label: '审核通过',
          value: 1,
        },
        {
          label: '审核拒绝',
          value: -1,
        },
      ],
    },
  },
];
