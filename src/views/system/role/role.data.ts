import { BasicColumn, FormSchema } from '/@/components/Table';
import { h } from 'vue';
import { Switch } from 'ant-design-vue';
import { setRoleStatus } from '/@/api/sys/system';
import { useMessage } from '/@/hooks/web/useMessage';

export const columns: BasicColumn[] = [
  {
    title: '角色名称',
    dataIndex: 'name',
  },
  {
    title: '角色值',
    dataIndex: 'code',
  },
  {
    title: '排序',
    dataIndex: 'sort',
    width: 50,
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 120,
    customRender: ({ record }) => {
      if (!Reflect.has(record, 'pendingStatus')) {
        record.pendingStatus = false;
      }
      return h(Switch, {
        checked: record.status,
        checkedChildren: '启用',
        unCheckedChildren: '禁用',
        checkedValue: 1,
        unCheckedValue: 2,
        loading: record.pendingStatus,
        disabled: record.code === 'superAdmin',
        onChange(checked: number) {
          record.pendingStatus = true;
          const { createMessage } = useMessage();
          if (record.code === 'superAdmin') {
            createMessage.error('超级管理员角色不能禁用');
            record.pendingStatus = false;
            return;
          }
          setRoleStatus(record.id, checked)
            .then(() => {
              record.status = checked;
              createMessage.success(`已成功修改角色状态`);
            })
            .catch(() => {
              createMessage.error('修改角色状态失败');
            })
            .finally(() => {
              record.pendingStatus = false;
            });
        },
      });
    },
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
  },
  {
    title: '备注',
    dataIndex: 'remark',
  },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'roleNme',
    label: '角色名称',
    component: 'Input',
    colProps: { span: 8 },
  },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    componentProps: {
      options: [
        { label: '启用', value: '1' },
        { label: '停用', value: '0' },
      ],
    },
    colProps: { span: 8 },
  },
];

export const formSchema: FormSchema[] = [
  {
    field: 'name',
    label: '角色名称',
    required: true,
    component: 'Input',
  },
  {
    field: 'code',
    label: '角色值',
    required: true,
    component: 'Input',
  },
  {
    field: 'status',
    label: '状态',
    component: 'RadioButtonGroup',
    defaultValue: 1,
    componentProps: {
      options: [
        { label: '启用', value: 1 },
        { label: '停用', value: 2 },
      ],
    },
  },
  {
    label: '备注',
    field: 'remark',
    component: 'InputTextArea',
  },
];

export const permissionSchema: FormSchema[] = [
  {
    field: 'name',
    label: '角色名称',
    required: true,
    component: 'Input',
    componentProps: {
      disabled: true,
    },
  },
  {
    field: 'code',
    label: '角色值',
    required: true,
    component: 'Input',
    componentProps: {
      disabled: true,
    },
  },
  {
    field: 'data_scope',
    label: '数据权限',
    required: true,
    component: 'Select',
    componentProps: {
      options: [
        { value: 1, label: '全部数据权限' },
        { value: 2, label: '自定义数据权限' },
        { value: 3, label: '本部门数据权限' },
        { value: 4, label: '本部门及下属部门数据权限' },
        { value: 5, label: '本人数据权限' },
        // { value: 6, label: '本部门及以下数据权限（数据表部门ID）' },
      ],
    },
  },
  {
    label: '部门列表',
    field: 'dept_ids',
    component: 'ApiTree',
    required: true,
    slot: 'menu',
    ifShow: ({ values }) => {
      return values.data_scope === 2;
    },
  },
];

export const menuSchema: FormSchema[] = [
  {
    field: 'name',
    label: '角色名称',
    required: true,
    component: 'Input',
    componentProps: {
      disabled: true,
    },
  },
  {
    field: 'code',
    label: '角色值',
    required: true,
    component: 'Input',
    componentProps: {
      disabled: true,
    },
  },
  {
    label: '菜单列表',
    field: 'menu_ids',
    component: 'Input',
    slot: 'menu',
  },
];
