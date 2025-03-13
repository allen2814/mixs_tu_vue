import { BasicColumn, FormSchema } from '@/components/Table';
import { h, reactive } from 'vue';
import { Avatar, Switch } from 'ant-design-vue';
import { getGroupList } from '@/api/album/group';
import { listUser } from '@/api/user/user';
import { uploadImgApi } from '@/api/sys/upload';
import { useMessage } from '@/hooks/web/useMessage';
import { changeStatus } from '@/api/album/cv';
import { debounce } from 'lodash-es';

export const columns: BasicColumn[] = [
  {
    title: '用户',
    dataIndex: ['user', 'name'],
  },
  {
    title: '组织',
    dataIndex: ['org', 'name'],
  },
  {
    title: '昵称',
    dataIndex: ['info', 'nickname'],
  },
  {
    title: '头像',
    dataIndex: ['info', 'avatar'],
    customRender: ({ value }) => {
      return h(Avatar, {
        src: value ?? 'http://backend.xiread.cn/uploadfile/20240519/650691531979632640.png',
        size: 'large',
      });
    },
  },
  {
    title: '性别',
    dataIndex: ['info', 'sex'],
    customRender: ({ value }) => {
      switch (value) {
        case 1:
          return '男';
        case 2:
          return '女';
        default:
          return '未知';
      }
    },
  },
  {
    title: '声线地址',
    dataIndex: ['info', 'sound_ray'],
    defaultHidden: true,
  },
  {
    title: '血型',
    dataIndex: ['info', 'blood_type'],
    defaultHidden: true,
  },
  {
    title: '职业',
    dataIndex: ['info', 'duty'],
    defaultHidden: true,
  },
  {
    title: '生日',
    dataIndex: ['info', 'birthday'],
    defaultHidden: true,
  },
  {
    title: '别名',
    dataIndex: ['info', 'alias'],
    defaultHidden: true,
  },
  {
    title: '资料履历',
    dataIndex: ['info', 'intro'],
    defaultHidden: true,
  },
  {
    title: '排序',
    dataIndex: 'sort_order',
    fixed: 'right',
    width: 150,
    edit: true,
    editComponent: 'InputNumber',
  },
  {
    title: '是否推荐',
    dataIndex: 'is_rec',
    fixed: 'right',
    auth: ['album:cv:update'],
    customRender: ({ record }) => {
      if (!Reflect.has(record, 'pendingStatus')) {
        record.pendingStatus = false;
      }
      return h(Switch, {
        checked: record.is_rec,
        checkedChildren: '是',
        unCheckedChildren: '否',
        checkedValue: 1,
        unCheckedValue: 0,
        loading: record.pendingStatus,
        // @ts-ignore
        onChange(checked: number) {
          record.pendingStatus = true;
          const { createMessage } = useMessage();
          changeStatus(record.cv_id, { status: checked })
            .then(() => {
              record.is_rec = checked;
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
  {
    title: '创建时间',
    dataIndex: 'created_at',
  },
  {
    title: '更新时间',
    dataIndex: 'updated_at',
    defaultHidden: true,
  },
];

export const schemas: FormSchema[] = [
  {
    field: 'user_id',
    label: '用户',
    component: 'ApiSelect',
    required: true,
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
    field: 'org_id',
    label: '组织',
    component: 'ApiSelect',
    componentProps: () => {
      const searchAdver = reactive({
        search_key: '',
      });
      return {
        api: getGroupList,
        resultField: 'items',
        labelField: 'name',
        valueField: 'org_id',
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
    field: 'info.nickname',
    label: '昵称',
    component: 'Input',
    required: true,
  },
  {
    field: 'info.avatar',
    label: '头像',
    component: 'CropperAvatar',
    componentProps: {
      uploadApi: uploadImgApi,
      uploadParams: {
        storage_mode: 2,
      },
      width: 100,
      showBtn: false,
    },
  },
  {
    field: 'info.sex',
    label: '性别',
    component: 'Select',
    defaultValue: 1,
    componentProps: {
      options: [
        {
          label: '男',
          value: 1,
        },
        {
          label: '女',
          value: 2,
        },
        {
          label: '未知',
          value: -1,
        },
      ],
    },
  },
  {
    field: 'info.sound_ray',
    label: '声线地址',
    component: 'Input',
  },
  {
    field: 'info.blood_type',
    label: '血型',
    component: 'Select',
    componentProps: {
      options: [
        {
          label: 'A',
          value: 'A',
        },
        {
          label: 'B',
          value: 'B',
        },
        {
          label: 'O',
          value: 'O',
        },
        {
          label: 'AB',
          value: 'AB',
        },
      ],
    },
  },
  {
    field: 'info.duty',
    label: '职业',
    component: 'Input',
  },
  {
    field: 'info.birthday',
    label: '生日',
    component: 'DatePicker',
  },
  {
    field: 'info.alias',
    label: '别名',
    component: 'Input',
  },
  {
    field: 'info.intro',
    label: '资料履历',
    component: 'InputTextArea',
    componentProps: {
      autoSize: {
        minRows: 3,
        maxRows: 6,
      },
    },
    colProps: {
      span: 24,
    },
  },
];
export const searchSchemas: FormSchema[] = [
  {
    field: 'org_id',
    label: '组织',
    component: 'ApiSelect',
    componentProps: () => {
      const searchAdver = reactive({
        search_key: '',
      });
      return {
        api: getGroupList,
        resultField: 'items',
        labelField: 'name',
        valueField: 'org_id',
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
    field: 'nickname',
    label: '昵称',
    component: 'Input',
  },
];
