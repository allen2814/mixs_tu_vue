import { BasicColumn, FormSchema } from '@/components/Table';
import { h } from 'vue';
import { Switch, Tag } from 'ant-design-vue';
import { useMessage } from '@/hooks/web/useMessage';
import { changeStatus } from '@/api/setting/crontab';
import { schemas } from '@/views/ad/ks/app/data';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'name',
    title: '任务名称',
    width: 180,
  },
  {
    dataIndex: 'type',
    title: '任务类型',
    width: 180,
    customRender: ({ value }) => {
      const name = { 1: '命令任务', 2: '类任务', 3: 'URL任务', 4: 'PHP脚本任务' };
      const color = { 1: '#b7d332', 2: '#108b96', 3: '#895b8a', 4: '#c7dc68' };
      return h(Tag, { color: color[value] }, () => name[value]);
    },
  },
  {
    dataIndex: 'rule',
    title: '任务规则',
    width: 200,
  },
  {
    dataIndex: 'target',
    title: '调用目标',
  },
  {
    dataIndex: 'singleton',
    title: '单次执行',
    width: 120,
    customRender: ({ value }) => {
      const text = { 1: '是', 2: '否' };
      return text[value];
    },
  },
  {
    dataIndex: 'status',
    title: '状态',
    width: 150,
    customRender: ({ record }) => {
      if (!Reflect.has(record, 'pendingStatus')) {
        record.pendingStatus = false;
      }
      return h(Switch, {
        checked: record.status,
        checkedChildren: '启用',
        unCheckedChildren: '停用',
        checkedValue: 1,
        unCheckedValue: 2,
        loading: record.pendingStatus,
        onChange(checked: number) {
          record.pendingStatus = true;
          const { createMessage } = useMessage();
          changeStatus({ id: record.id, status: checked })
            .then(() => {
              record.status = checked;
              createMessage.success(`修改状态成功`);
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
];

export const schemas: FormSchema[] = [
  {
    label: '任务名称',
    field: 'name',
    component: 'Input',
    required: true,
  },
  {
    label: '任务类型',
    field: 'type',
    component: 'Select',
    required: true,
    defaultValue: 1,
    componentProps: {
      options: [
        {
          label: '命令任务',
          value: 1,
        },
        {
          label: '类任务',
          value: 2,
        },
        {
          label: 'URL任务',
          value: 3,
        },
        {
          label: 'PHP脚本任务',
          value: 4,
        },
      ],
    },
  },
  {
    label: '定时规则',
    field: 'rule',
    component: 'Input',
    required: true,
    defaultValue: '* * * * *',
  },
  {
    label: '调用目标',
    field: 'target',
    component: 'InputTextArea',
    required: true,
  },
  {
    label: '任务参数',
    field: 'parameter',
    component: 'InputTextArea',
  },
  {
    field: 'singleton',
    label: '单次执行',
    component: 'RadioGroup',
    defaultValue: 2,
    componentProps: {
      options: [
        {
          label: '是',
          value: 1,
        },
        {
          label: '否',
          value: 2,
        },
      ],
    },
  },
  {
    field: 'status',
    label: '状态',
    component: 'RadioGroup',
    defaultValue: 1,
    componentProps: {
      options: [
        {
          label: '启用',
          value: 1,
        },
        {
          label: '停用',
          value: 2,
        },
      ],
    },
  },
  {
    label: '备注',
    field: 'remark',
    component: 'InputTextArea',
  },
];

export const logColumns: BasicColumn[] = [
  {
    title: '执行时间',
    dataIndex: 'created_at',
    width: 180,
  },
  {
    title: '执行目标',
    dataIndex: 'target',
  },
  {
    title: '执行结果',
    dataIndex: 'status',
    width: 100,
    customRender: ({ value }) => {
      const name = { 1: '成功', 2: '失败' };
      const color = { 1: '#38b48b', 2: '#e83929' };
      return h(Tag, { color: color[value] }, () => name[value]);
    },
  },
  {
    title: '异常信息',
    dataIndex: 'exception_info',
    width: 100,
  },
];
