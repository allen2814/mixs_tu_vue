import { getAllRoleList, getDeptList, getPostList, setAccountStatus } from '/@/api/demo/system';
import { BasicColumn, FormSchema } from '/@/components/Table';
import { h } from 'vue';
import { Switch } from 'ant-design-vue';
import { useMessage } from '@/hooks/web/useMessage';

export const columns: BasicColumn[] = [
  {
    title: '头像',
    dataIndex: 'avatar',
  },
  {
    title: '用户名',
    dataIndex: 'username',
  },
  {
    title: '昵称',
    dataIndex: 'nickname',
  },
  {
    title: '手机',
    dataIndex: 'phone',
  },
  {
    title: '邮箱',
    dataIndex: 'email',
  },
  {
    title: '状态',
    dataIndex: 'status',
    customRender: ({ record }) => {
      if (!Reflect.has(record, 'pendingStatus')) {
        record.pendingStatus = false;
      }
      return h(Switch, {
        checked: record.status,
        checkedChildren: '停用',
        unCheckedChildren: '启用',
        checkedValue: 1,
        unCheckedValue: 2,
        loading: record.pendingStatus,
        onChange(checked: number) {
          record.pendingStatus = true;
          const { createMessage } = useMessage();
          setAccountStatus(record.id, checked)
            .then(() => {
              record.status = checked;
              createMessage.success(`已成功修改用户状态`);
            })
            .catch(() => {
              createMessage.error('修改用户状态失败');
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
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'account',
    label: '用户名',
    component: 'Input',
    colProps: { span: 8 },
  },
  {
    field: 'nickname',
    label: '昵称',
    component: 'Input',
    colProps: { span: 8 },
  },
];

export const accountFormSchema: FormSchema[] = [
  {
    field: 'avatar',
    label: '头像',
    component: 'Upload',
    slot: 'avatar',
    colProps: {
      span: 24,
    },
  },
  {
    field: 'username',
    label: '用户名',
    component: 'Input',
    required: true,
  },
  {
    field: 'password',
    label: '密码',
    component: 'InputPassword',
    required: true,
  },

  {
    label: '角色',
    field: 'role_ids',
    component: 'ApiSelect',
    componentProps: {
      mode: 'multiple',
      api: getAllRoleList,
      labelField: 'name',
      valueField: 'id',
    },
    required: true,
  },
  {
    label: '所属岗位',
    field: 'post_ids',
    component: 'ApiSelect',
    componentProps: {
      mode: 'multiple',
      api: getPostList,
      labelField: 'name',
      valueField: 'id',
    },
  },
  {
    field: 'dept_ids',
    label: '所属部门',
    component: 'ApiTreeSelect',
    componentProps: {
      api: getDeptList,
      multiple: true,
      fieldNames: {
        label: 'label',
        key: 'id',
        value: 'value',
      },
      getPopupContainer: () => document.body,
    },
    required: true,
  },
  {
    field: 'nickname',
    label: '昵称',
    component: 'Input',
    required: true,
  },
  {
    label: '手机',
    field: 'phone',
    component: 'InputNumber',
  },

  {
    label: '邮箱',
    field: 'email',
    component: 'Input',
  },

  {
    label: '备注',
    field: 'remark',
    component: 'InputTextArea',
    colProps: {
      span: 24,
    },
  },
];
