import { FormSchema } from '@/components/Form';
import { FormItem, FormItemRest, Input, InputNumber, Select } from 'ant-design-vue';
import { uploadImgApi } from '@/api/sys/upload';

export const schemas: FormSchema[] = [
  {
    required: true,
    field: 'egold_type',
    defaultValue: 'add',
    fields: ['egold'],
    defaultValueObj: { egold: 0 },
    component: 'InputNumber',
    label: '币',
    render({ model, field }) {
      return (
        <Input.Group compact>
          <Select style="width: 180px" allowClear v-model:value={model[field]}>
            <Select.Option value="add">增加</Select.Option>
            <Select.Option value="reduce">减少</Select.Option>
          </Select>
          <FormItem name="egold" rules={[{ required: true }]}>
            <FormItemRest style="width: 180px">
              <InputNumber v-model:value={model['egold']} />
            </FormItemRest>
          </FormItem>
        </Input.Group>
      );
    },
  },
  {
    required: true,
    field: 'coupon_type',
    defaultValue: 'add',
    fields: ['coupon'],
    defaultValueObj: { coupon: 0 },
    component: 'InputNumber',
    label: '券',
    render({ model, field }) {
      return (
        <Input.Group compact>
          <Select style="width: 180px" allowClear v-model:value={model[field]}>
            <Select.Option value="add">增加</Select.Option>
            <Select.Option value="reduce" disabled={true}>
              减少
            </Select.Option>
          </Select>
          <FormItem name="coupon" rules={[{ required: true }]}>
            <FormItemRest style="width: 180px">
              <InputNumber v-model:value={model['coupon']} />
            </FormItemRest>
          </FormItem>
        </Input.Group>
      );
    },
  },
  {
    required: true,
    field: 'yp_type',
    defaultValue: 'add',
    fields: ['yp'],
    defaultValueObj: { yp: 0 },
    component: 'InputNumber',
    label: '月票',
    render({ model, field }) {
      return (
        <Input.Group compact>
          <Select style="width: 180px" allowClear v-model:value={model[field]}>
            <Select.Option value="add">增加</Select.Option>
            <Select.Option value="reduce">减少</Select.Option>
          </Select>
          <FormItem name="yp" rules={[{ required: true }]}>
            <FormItemRest style="width: 180px">
              <InputNumber v-model:value={model['yp']} />
            </FormItemRest>
          </FormItem>
        </Input.Group>
      );
    },
  },
  {
    required: true,
    field: 'month_type',
    defaultValue: 'add',
    fields: ['month'],
    defaultValueObj: { month: 0 },
    component: 'InputNumber',
    label: '包月天数',
    render({ model, field }) {
      return (
        <Input.Group compact>
          <Select style="width: 180px" allowClear v-model:value={model[field]}>
            <Select.Option value="add">增加</Select.Option>
            <Select.Option value="reduce">减少</Select.Option>
          </Select>
          <FormItem name="month" rules={[{ required: true }]}>
            <FormItemRest style="width: 180px">
              <InputNumber v-model:value={model['month']} />
            </FormItemRest>
          </FormItem>
        </Input.Group>
      );
    },
  },
  {
    required: true,
    field: 'month_svip',
    defaultValue: 'add',
    fields: ['svip_days'],
    defaultValueObj: { svip_days: 0 },
    component: 'InputNumber',
    label: 'SVIP天数',
    render({ model, field }) {
      return (
        <Input.Group compact>
          <Select style="width: 180px" allowClear v-model:value={model[field]}>
            <Select.Option value="add">增加</Select.Option>
            <Select.Option value="reduce">减少</Select.Option>
          </Select>
          <FormItem name="month" rules={[{ required: true }]}>
            <FormItemRest style="width: 180px">
              <InputNumber v-model:value={model['svip_days']} />
            </FormItemRest>
          </FormItem>
        </Input.Group>
      );
    },
  },
  {
    field: 'mobile',
    component: 'InputNumber',
    label: '手机号',
    colProps: {
      span: 12,
    },
  },
  {
    field: 'info.sex',
    component: 'Select',
    label: '性别',
    colProps: {
      span: 12,
    },
    componentProps: {
      options: [
        {
          label: '男',
          value: 1,
        },
        {
          label: '女',
          value: 0,
        },
      ],
    },
  },
  {
    field: 'info.avatar',
    label: '头像',
    component: 'CropperAvatar',
    componentProps: {
      uploadApi: uploadImgApi,
      width: 100,
      showBtn: false,
      uploadParams: {
        storage_mode: 2,
      },
    },
    colProps: {
      span: 12,
    },
  },
];
