import { FormSchema } from '@/components/Form';
import { FormItem, FormItemRest, Input, InputNumber, Select } from 'ant-design-vue';

const options = [
  {
    label: '天',
    value: 1,
  },
  {
    label: '小时',
    value: 2,
  },
  {
    label: '分钟',
    value: 3,
  },
];
export const schemas: FormSchema[] = [
  {
    label: '客户端',
    field: 'category_id',
    component: 'RadioGroup',
    required: true,
    defaultValue: 1,
    componentProps: {
      options: [
        { label: 'Android', value: 1 },
        { label: 'IOS', value: 2 },
      ],
    },
  },
  {
    label: 'SVIP',
    field: 'is_svip',
    component: 'RadioGroup',
    required: true,
    defaultValue: 0,
    componentProps: {
      options: [
        { label: '否', value: 0 },
        { label: '是', value: 1 },
      ],
    },
  },
  {
    label: '名称',
    field: 'name',
    component: 'Input',
    required: true,
    colProps: { span: 24 },
  },
  {
    label: '类型',
    field: 'type_id',
    component: 'Select',
    required: true,
    defaultValue: 5,
    componentProps: {
      options: [
        { label: '币', value: 1 },
        { label: '包月', value: 2 },
        { label: '连续包月', value: 3 },
        { label: '包年', value: 4 },
        { label: '天', value: 5 },
      ],
    },
  },
  {
    field: 'egold',
    label: '赠币',
    component: 'InputNumber',
    required: true,
    defaultValue: 1,
    componentProps: {
      min: 1,
      precision: 0,
    },
    ifShow: ({ values }) => {
      return values.type_id === 1;
    },
  },
  {
    field: 'coupon',
    label: '赠券',
    required: true,
    defaultValue: 0,
    component: 'InputNumber',
    componentProps: {
      min: 0,
      precision: 0,
    },
    ifShow: ({ values }) => {
      return values.type_id === 1;
    },
  },
  {
    field: 'month_time',
    label: '包月天数',
    required: true,
    defaultValue: 30,
    component: 'InputNumber',
    componentProps: {
      min: 1,
      precision: 0,
      addonAfter: '天',
    },
    ifShow: ({ values }) => {
      return values.type_id === 2 || values.type_id === 3;
    },
  },
  {
    field: 'year_day',
    label: '包年天数',
    required: true,
    defaultValue: 365,
    component: 'InputNumber',
    componentProps: {
      min: 1,
      precision: 0,
      addonAfter: '天',
    },
    ifShow: ({ values }) => {
      return values.type_id === 4;
    },
  },
  {
    field: 'day_time',
    label: '时长',
    required: true,
    defaultValue: 1,
    component: 'InputNumber',
    fields: ['day_type'],
    defaultValueObj: { day_type: 1 },
    ifShow: ({ values }) => {
      return values.type_id === 5;
    },
    render({ model }, { disabled }) {
      return (
        <FormItem name="day_time" rules={[{ required: true, message: '请输入天数' }]}>
          <Input.Group compact>
            <InputNumber
              style="width: 60%"
              defaultValue={1}
              v-model:value={model['day_time']}
              disabled={disabled}
              min={1}
              max={500}
              precision={0}
            />
            <FormItemRest>
              <Select disabled={disabled} style="width: 40%" v-model:value={model['day_type']}>
                {options.map((item) => {
                  return (
                    <Select.Option key={item.value} value={item.value}>
                      {item.label}
                    </Select.Option>
                  );
                })}
              </Select>
            </FormItemRest>
          </Input.Group>
        </FormItem>
      );
    },
  },
  {
    field: 'sort_order',
    label: '排序',
    defaultValue: 1,
    component: 'InputNumber',
    required: true,
    helpMessage: '数字越大越靠前',
    componentProps: {
      min: 1,
      max: 100,
      precision: 0,
    },
  },
  {
    field: 'money',
    label: '价格',
    component: 'InputNumber',
    required: true,
    defaultValue: 1,
    componentProps: {
      addonAfter: '元',
      min: 1,
      max: 5000,
      precision: 2,
    },
  },
  {
    field: 'status',
    label: '状态',
    component: 'RadioGroup',
    required: true,
    defaultValue: 1,
    componentProps: {
      options: [
        { label: '正常', value: 1 },
        { label: '隐藏', value: 2 },
      ],
    },
  },
  {
    field: 'icon',
    label: '标签',
    component: 'Select',
    defaultValue: 'http://oss-api-audio.zuidie.net/common/tuijian.webp',
    componentProps: {
      options: [
        { label: '包年', value: 'http://oss-api-audio.zuidie.net/common/baonian.webp' },
        { label: '包月', value: 'http://oss-api-audio.zuidie.net/common/baoyue.webp' },
        { label: '试用', value: 'http://oss-api-audio.zuidie.net/common/shiyong.webp' },
        { label: '推荐', value: 'http://oss-api-audio.zuidie.net/common/tuijian.webp' },
      ],
    },
  },
  {
    field: 'is_activity',
    label: '开启活动',
    component: 'RadioGroup',
    colProps: { span: 24 },
    required: true,
    defaultValue: 0,
    componentProps: {
      options: [
        { label: '否', value: 0 },
        { label: '是', value: 1 },
      ],
    },
  },
  {
    field: 'activity_money',
    label: '价格',
    component: 'InputNumber',
    required: true,
    defaultValue: 1,
    componentProps: {
      addonAfter: '元',
      min: 1,
      max: 5000,
      precision: 2,
    },
    ifShow: ({ values }) => {
      return values.is_activity === 1;
    },
  },
  {
    field: 'validity',
    label: '有效期',
    component: 'RangePicker',
    componentProps: {
      showTime: true,
      format: 'YYYY-MM-DD HH:mm',
    },
    required: true,
    ifShow: ({ values }) => {
      return values.is_activity === 1;
    },
  },
  {
    field: 'description',
    label: '介绍',
    component: 'InputTextArea',
    colProps: { span: 24 },
    componentProps: {
      autoSize: { minRows: 2, maxRows: 5 },
    },
  },
  {
    field: 'desc_1',
    label: '说明1',
    component: 'InputTextArea',
    colProps: { span: 24 },
    componentProps: {
      autoSize: { minRows: 2, maxRows: 5 },
    },
  },
  {
    field: 'desc_2',
    label: '说明2',
    component: 'InputTextArea',
    colProps: { span: 24 },
    componentProps: {
      autoSize: { minRows: 2, maxRows: 5 },
    },
  },
  {
    field: 'desc_3',
    label: '说明3',
    component: 'InputTextArea',
    colProps: { span: 24 },
    componentProps: {
      autoSize: { minRows: 2, maxRows: 5 },
    },
  },
];
