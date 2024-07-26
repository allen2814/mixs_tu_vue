import { BasicColumn, FormSchema } from '@/components/Table';
import { h } from 'vue';
import { Badge, Switch } from 'ant-design-vue';
import { useMessage } from '@/hooks/web/useMessage';
import { changeStatus } from '@/api/album/barrage';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'album_name',
    title: '剧集',
    width: 250,
    ellipsis: false,
  },
  {
    dataIndex: 'sound_name',
    title: '章节',
    width: 180,
    ellipsis: false,
  },
  {
    dataIndex: 'user',
    title: '用户',
    width: 180,
  },
  {
    dataIndex: 'position',
    title: '弹幕位置/秒',
    width: 120,
  },
  {
    dataIndex: 'content',
    title: '内容',
    ellipsis: false,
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
        checkedValue: 1,
        unCheckedValue: 0,
        loading: record.pendingStatus,
        onChange(checked: number) {
          record.pendingStatus = true;
          const { createMessage } = useMessage();
          changeStatus(record.id, checked)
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
  {
    dataIndex: 'created_at',
    title: '时间',
    width: 170,
  },
  {
    dataIndex: 'type_id',
    title: '来源',
    width: 100,
    customRender: ({ value }) => {
      const color = value === 2 ? 'red' : 'green';
      const texts = value === 2 ? '虚拟' : '真实';
      return h(Badge, { color: color, text: texts });
    },
  },
];

export const schema: FormSchema[] = [
  {
    field: 'content',
    label: '弹幕内容',
    component: 'InputTextArea',
    required: true,
    colProps: {
      span: 24,
    },
    componentProps: {
      showCount: true,
      maxlength: 30,
      autoSize: true,
    },
  },
  {
    field: 'position',
    label: '弹幕位置/秒',
    component: 'InputNumber',
    required: true,
    colProps: {
      span: 24,
    },
  },
  {
    field: 'status',
    label: '展示',
    component: 'RadioButtonGroup',
    defaultValue: 1,
    componentProps: {
      options: [
        { label: '展示', value: 1 },
        { label: '不展示', value: 0 },
      ],
    },
    colProps: {
      span: 24,
    },
  },
  {
    field: 'album_sound_id',
    label: '评论章节',
    component: 'Select',
    required: true,
  },
  {
    field: 'id',
    label: 'ID',
    component: 'InputNumber',
    show: false,
  },
];
