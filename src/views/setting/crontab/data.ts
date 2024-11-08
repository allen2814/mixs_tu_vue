import { BasicColumn, FormSchema } from '@/components/Table';
import { h, reactive } from 'vue';
import { Switch, Tag } from 'ant-design-vue';
import { useMessage } from '@/hooks/web/useMessage';
import { changeStatus } from '@/api/setting/crontab';
import { taskNameColor } from '@/utils/const';
import { debounce } from 'lodash-es';
import { listAlbums } from '@/api/album/album';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'name',
    title: '任务名称',
    ellipsis: false,
  },
  {
    dataIndex: 'type',
    title: '任务类型',
    width: 180,
    customRender: ({ value }) => {
      return h(Tag, { color: taskNameColor[value]?.color }, () => taskNameColor[value]?.name);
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
        // @ts-ignore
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
export const customColumns: BasicColumn[] = [
  {
    dataIndex: 'name',
    title: '剧集名称',
    ellipsis: false,
  },
  ...columns.filter((it) => !['name', 'type', 'rule', 'target'].includes(it.dataIndex as string)),
];
export const searchSchemas: FormSchema[] = [
  {
    field: 'task_name',
    label: '剧集',
    component: 'Input',
  },
];

const schemasOth: FormSchema[] = [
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
    label: '调用目标',
    field: 'target',
    component: 'InputTextArea',
    required: true,
  },
  {
    label: '定时规则',
    field: 'rule',
    component: 'Input',
    required: true,
    defaultValue: '* * * * *',
  },
  {
    label: '任务参数',
    field: 'parameter',
    component: 'InputTextArea',
  },
  ...schemasOth,
];

export const customSchemas: FormSchema[] = [
  {
    label: '剧集',
    field: 'custom_id',
    component: 'ApiSelect',
    required: true,
    componentProps: () => {
      const searchAdver = reactive({
        keyword: '',
      });
      return {
        api: async (e) => {
          const { items, pageInfo } = await listAlbums(e);
          console.log(JSON.parse('{"-i":123,"-m":4324,"-a":16}'));

          return {
            pageInfo,
            items: items?.map((item) => ({
              ...item,
              custom_name: item.album_name,
              custom_id: item.album_id,
            })),
          };
        },
        resultField: 'items',
        labelField: 'custom_name',
        valueField: 'custom_id',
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
  {
    label: '定时规则',
    field: 'rule',
    component: 'Input',
    required: true,
    defaultValue: '* * * * *',
  },
  {
    label: '最小值',
    field: 'min',
    component: 'InputNumber',
    required: true,
    componentProps: {
      min: 1,
    },
  },
  {
    label: '最大值',
    field: 'max',
    component: 'InputNumber',
    required: true,
  },
  ...schemasOth,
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
