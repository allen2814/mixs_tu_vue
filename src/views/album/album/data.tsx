import { BasicColumn, FormSchema } from '@/components/Table';
import { h } from 'vue';
import { Input, Select, Switch, Tag, FormItem, FormItemRest } from 'ant-design-vue';
import { useMessage } from '@/hooks/web/useMessage';
import { changeStatus, seriesList } from '@/api/album/album';
import { uploadImgApi } from '@/api/sys/upload';

const custom_typeKey2typeValueRules = (model) => {
  return [
    {
      required: true,
      validator: async () => {
        if (!model.typeValue) return Promise.reject('请输入季数');
        Promise.resolve();
      },
    },
  ];
};

const series = await seriesList();

export const columns: BasicColumn[] = [
  {
    dataIndex: ['info', 'name'],
    title: '剧集名',
  },
  {
    dataIndex: ['info', 'alias'],
    title: '别名',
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
    dataIndex: ['status'],
    title: '上架状态',
    width: 120,
    auth: ['album:album:change_status'],
    customRender: ({ record }) => {
      if (!Reflect.has(record, 'pendingStatus')) {
        record.pendingStatus = false;
      }
      return h(Switch, {
        checked: record.status,
        checkedChildren: '上架',
        unCheckedChildren: '下架',
        checkedValue: 1,
        unCheckedValue: 0,
        loading: record.pendingStatus,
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
      });
    },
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

export const schemas: FormSchema[] = [
  {
    field: 'album.status',
    label: '上架状态',
    component: 'Switch',
    defaultValue: 1,
    show: false,
    componentProps: {
      checkedChildren: '上架',
      unCheckedChildren: '下架',
      checkedValue: 1,
      unCheckedValue: 0,
    },
  },
  {
    field: 'info.name',
    label: '剧集名',
    component: 'Input',
    required: true,
  },
  {
    field: 'info.alias',
    label: '别名',
    component: 'Input',
  },
  {
    field: 'info.cover',
    label: '封面',
    component: 'ImageUpload',
    required: true,
    componentProps: {
      api: uploadImgApi,
      uploadParams: {
        storage_mode: 2,
      },
      name: 'image',
      maxSize: 5,
      maxNumber: 1,
      multiple: false,
      accept: ['image/*'],
    },
  },
  {
    field: 'info.album_sort_id',
    label: '上级分类',
    component: 'TreeSelect',
    componentProps: {
      fieldNames: {
        label: 'name',
        value: 'id',
      },
    },
    colProps: { span: 12 },
  },
  {
    field: 'info.author',
    label: '原著作者',
    component: 'Input',
    colProps: { span: 12 },
  },
  {
    field: 'info.tags',
    label: '标签',
    slot: 'tags',
  },
  {
    field: 'info.intro',
    label: '简介',
    component: 'InputTextArea',
    componentProps: {
      autoSize: { minRows: 4, maxRows: 7 },
    },
  },
  {
    field: 'info.status',
    label: '剧集状态',
    component: 'RadioGroup',
    defaultValue: 1,
    required: true,
    colProps: { span: 12 },
    componentProps: {
      options: [
        { label: '连载中', value: 2 },
        { label: '已完结', value: 1 },
      ],
    },
  },
  {
    field: 'info.origin',
    label: '创作类型',
    component: 'RadioGroup',
    defaultValue: 1,
    required: true,
    colProps: { span: 12 },
    componentProps: {
      options: [
        { label: '原创', value: 1 },
        { label: '转载', value: 2 },
      ],
    },
  },
  {
    field: 'info.series_type',
    label: '系列类型',
    required: true,
    component: 'RadioGroup',
    colProps: { span: 12 },
    defaultValue: 1,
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
  {
    field: 'info.free_duration',
    label: '免费时长',
    component: 'InputNumber',
    colProps: { span: 12 },
    defaultValue: 0,
    required: true,
    componentProps: {
      defaultValue: 0,
    },
    ifShow: ({ values }) => {
      return values['info.series_type'] === 2;
    },
  },
  {
    ifShow: ({ values }) => {
      return values['info.series_type'] === 3;
    },
    field: 'typeKey',
    fields: ['typeValue'],
    defaultValueObj: { typeValue: '第一季' },
    component: 'Input',
    renderColContent({ model, field }, { disabled }) {
      return (
        <FormItem name="typeKey" label="关联剧集" rules={custom_typeKey2typeValueRules(model)}>
          <Input.Group compact>
            <Select
              allowClear
              disabled={disabled}
              style="width: calc(100% - 100px)"
              v-model:value={model[field]}
              placeholder="关联剧集"
            >
              {series.map((item) => {
                return (
                  <Select.Option key={item.value} value={item.value}>
                    {item.label}
                  </Select.Option>
                );
              })}
            </Select>
            <FormItemRest>
              <Input
                style="width: 100px; margin-left: -1px;"
                placeholder="请输入"
                v-model:value={model['typeValue']}
                disabled={disabled}
              />
            </FormItemRest>
          </Input.Group>
        </FormItem>
      );
    },
    colProps: {
      span: 12,
    },
    dynamicDisabled: ({ values }) => {
      return !!values.field_disabled;
    },
  },
  {
    field: 'info.is_vip',
    label: 'VIP专享',
    required: true,
    colProps: { span: 12 },
    component: 'RadioGroup',
    defaultValue: 0,
    componentProps: {
      options: [
        {
          label: '否',
          value: 0,
        },
        {
          label: '是',
          value: 1,
        },
      ],
    },
  },
  {
    field: 'info.is_new',
    label: '是否新品',
    required: true,
    colProps: { span: 12 },
    component: 'RadioGroup',
    defaultValue: 1,
    componentProps: {
      options: [
        {
          label: '否',
          value: 0,
        },
        {
          label: '是',
          value: 1,
        },
      ],
    },
  },
  {
    field: 'info.is_exclusive',
    label: '是否独播',
    required: true,
    colProps: { span: 12 },
    component: 'RadioGroup',
    defaultValue: 1,
    componentProps: {
      options: [
        {
          label: '否',
          value: 0,
        },
        {
          label: '是',
          value: 1,
        },
      ],
    },
  },
];
