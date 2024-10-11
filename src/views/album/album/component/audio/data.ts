import { BasicColumn, FormSchema } from '@/components/Table';
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
import { h } from 'vue';
import { Badge, Tag } from 'ant-design-vue';
import { uploadApi, uploadImgApi } from '@/api/sys/upload';

dayjs.extend(duration);
export const columns: BasicColumn[] = [
  {
    dataIndex: ['info', 'name'],
    title: '名称',
  },
  {
    dataIndex: ['info', 'cover'],
    title: '封面',
    width: 80,
  },
  {
    dataIndex: ['info', 'url'],
    title: '音频',
    width: 220,
  },
  {
    dataIndex: ['info', 'duration'],
    title: '时长',
    width: 120,
    customRender: ({ value }) => {
      //将00:00:00以:号分割
      const [h, m, s] = value.split(':');
      if (h > 0) {
        return `${h}时${m}分${s}秒`;
      }
      return `${m}分${s}秒`;
    },
  },
  {
    dataIndex: ['sound_type'],
    title: '类型',
    width: 80,
    customRender: ({ value }) => {
      const type = value === 1;
      const text = type ? '音频' : '视频';
      const color = type ? '#88cb7f' : '#00a3af';
      return h(Tag, { color }, () => text);
    },
  },
  {
    dataIndex: ['sort_order'],
    title: '排序',
    width: 120,
    edit: true,
  },
  {
    dataIndex: ['status'],
    title: '状态',
    width: 80,
    customRender: ({ value }) => {
      const text = {
        1: '已发布',
        0: '待发布',
        2: '定时发布',
      };
      const color = {
        1: '#88cb7f',
        0: '#ff4d4f',
        2: '#ffc53d',
      };
      return h(Tag, { color: color[value] }, () => text[value]);
    },
    // customRender: ({ record }) => {
    //   if (!Reflect.has(record, 'pendingStatus')) {
    //     record.pendingStatus = false;
    //   }
    //   return h(Switch, {
    //     checked: record.status,
    //     checkedChildren: '上架',
    //     unCheckedChildren: '下架',
    //     checkedValue: 1,
    //     unCheckedValue: 0,
    //     loading: record.pendingStatus,
    //     onChange(checked: number) {
    //       record.pendingStatus = true;
    //       const { createMessage } = useMessage();
    //       changeStatus(record.album_sound_id, checked)
    //         .then(() => {
    //           record.status = checked;
    //           createMessage.success(`已成功修改状态`);
    //         })
    //         .catch(() => {
    //           createMessage.error('修改状态失败');
    //         })
    //         .finally(() => {
    //           record.pendingStatus = false;
    //         });
    //     },
    //   });
    // },
  },
  {
    dataIndex: ['is_free'],
    title: '是否收费',
    width: 80,
    customRender: ({ value }) => {
      const type = value === 1;
      const text = type ? '收费' : '免费';
      const color = type ? '#88cb7f' : '#00a3af';
      return h(Badge, { color, text });
    },
    // customRender: ({ record }) => {
    //   if (!Reflect.has(record, 'pendingFree')) {
    //     record.pendingFree = false;
    //   }
    //   return h(Switch, {
    //     checked: record.is_free,
    //     checkedChildren: '收费',
    //     unCheckedChildren: '免费',
    //     checkedValue: 1,
    //     unCheckedValue: 0,
    //     loading: record.pendingFree,
    //     onChange(checked: number) {
    //       record.pendingFree = true;
    //       const { createMessage } = useMessage();
    //       changeFee(record.album_sound_id, checked)
    //         .then(() => {
    //           record.is_free = checked;
    //           createMessage.success(`已成功修改状态`);
    //         })
    //         .catch(() => {
    //           createMessage.error('修改状态失败');
    //         })
    //         .finally(() => {
    //           record.pendingFree = false;
    //         });
    //     },
    //   });
    // },
  },
  {
    dataIndex: ['created_at'],
    title: '创建时间',
    width: 150,
  },
  {
    dataIndex: ['updated_at'],
    title: '更新时间',
    defaultHidden: true,
    width: 150,
  },
];

export const schemas: FormSchema[] = [
  {
    field: 'info.full_name',
    label: '完整名称',
    component: 'Input',
    required: true,
  },
  {
    field: 'info.name',
    label: '简洁名称',
    component: 'Input',
    required: true,
  },
  {
    field: 'info.cover',
    label: '封面',
    component: 'ImageUpload',
    colProps: { span: 12 },
    componentProps: {
      api: uploadImgApi,
      uploadParams: {
        storage_mode: 2,
      },
      name: 'image',
      maxSize: 5,
      maxNumber: 1,
      multiple: false,
      accept: ['jpg', 'png'],
    },
  },
  {
    field: 'sound_type',
    label: '文件类型',
    component: 'RadioGroup',
    defaultValue: 1,
    required: true,
    colProps: { span: 12 },
    componentProps: {
      options: [
        {
          label: '音频',
          value: 1,
        },
        {
          label: '视频',
          value: 2,
        },
      ],
    },
  },
  {
    field: 'info.url',
    label: '音频文件',
    required: true,
    slot: 'info_url',
    colProps: { span: 12 },
    ifShow: ({ model }) => {
      return model.sound_type === 1;
    },
  },
  {
    field: 'info.video_url',
    label: '视频文件',
    required: true,
    slot: 'video_url',
    colProps: { span: 12 },
    ifShow: ({ model }) => {
      return model.sound_type === 2;
    },
  },
  {
    field: 'info.lrc_url',
    label: '字幕文件',
    component: 'Upload',
    colProps: { span: 12 },
    componentProps: {
      api: uploadApi,
      maxSize: 500,
      maxNumber: 1,
      multiple: false,
      accept: ['lrc'],
      direct: true,
    },
  },
  {
    field: 'info.duration',
    label: '时长',
    component: 'TimePicker',
    required: true,
    colProps: { span: 12 },
    componentProps: {
      allowClear: false,
      showNow: false,
      valueFormat: 'HH:mm:ss',
    },
  },
  {
    field: 'sort_order',
    label: '排序',
    component: 'InputNumber',
    defaultValue: 1,
    required: true,
    colProps: { span: 12 },
  },
  {
    field: 'album_id',
    label: '剧集ID',
    component: 'Input',
    show: false,
  },
  {
    field: 'album_sound_id',
    label: '音频ID',
    component: 'Input',
    show: false,
  },
  {
    field: 'is_svip',
    label: '是否SVIP',
    required: true,
    component: 'RadioGroup',
    defaultValue: 0,
    colProps: { span: 12 },
    componentProps: ({ formModel }) => {
      return {
        options: [
          {
            label: '是',
            value: 1,
          },
          {
            label: '否',
            value: 0,
          },
        ],
        onChange(value) {
          let d: number;
          d = Number(value);
          if (value.target) {
            d = Number(value.target.value);
          }
          if (d === 1) {
            formModel.is_free = 1;
          }
        },
      };
    },
  },
  {
    field: 'svip_expiration',
    label: 'SVIP截止时间',
    component: 'DatePicker',
    required: true,
    helpMessage: '设置SVIP用户可听的截止时间,时间之后关闭svip可听',
    colProps: { span: 12 },
    componentProps: () => {
      const currentValue = dayjs().add(1, 'hour').format('HH:mm');
      return {
        valueFormat: 'YYYY-MM-DD HH:mm',
        showNow: false,
        showTime: {
          format: 'HH:mm',
          defaultValue: dayjs(currentValue, 'HH:mm'),
        },
        disabledDate: (current) => {
          return current && current < dayjs().startOf('day');
        },
      };
    },
    //添加规则,选择的时间必须大于当前时间
    rules: [
      {
        validator: (_, value) => {
          if (value && dayjs(value).isBefore(dayjs())) {
            return Promise.reject('时间必须大于当前时间');
          }
          return Promise.resolve();
        },
      },
    ],
    ifShow: ({ values }) => {
      return values.is_svip == 1;
    },
  },
  {
    field: 'is_free',
    label: '是否VIP',
    required: true,
    component: 'RadioGroup',
    defaultValue: 0,
    colProps: { span: 12 },
    componentProps: {
      options: [
        {
          label: '是',
          value: 1,
        },
        {
          label: '否',
          value: 0,
        },
      ],
    },
    dynamicDisabled: ({ values }) => {
      return values.is_svip == 1;
    },
  },
  {
    field: 'free_duration',
    label: '免费时长',
    component: 'InputNumber',
    defaultValue: 0,
    required: true,
    colProps: { span: 12 },
    ifShow: ({ values }) => {
      return values.is_free == 1;
    },
  },
  {
    field: 'info.type_id',
    label: '音频类型',
    component: 'RadioGroup',
    defaultValue: 1,
    required: true,
    colProps: { span: 12 },
    componentProps: {
      options: [
        {
          label: '正剧',
          value: 1,
        },
        {
          label: '花絮',
          value: 0,
        },
      ],
    },
  },
  {
    field: 'status',
    label: '状态',
    component: 'RadioGroup',
    required: true,
    defaultValue: 1,
    colProps: { span: 24 },
    componentProps: {
      options: [
        {
          label: '发布',
          value: 1,
        },
        {
          label: '待发布',
          value: 0,
        },
        {
          label: '定时发布',
          value: 2,
        },
      ],
    },
  },
  {
    field: 'cron.rule',
    label: '发布时间',
    component: 'DatePicker',
    colProps: { span: 18 },
    required: true,
    componentProps: () => {
      const currentValue = dayjs().add(1, 'hour').format('HH:mm');
      return {
        valueFormat: 'YYYY-MM-DD HH:mm',
        showNow: false,
        showTime: {
          format: 'HH:mm',
          defaultValue: dayjs(currentValue, 'HH:mm'),
        },
        disabledDate: (current) => {
          return current && current < dayjs().startOf('day');
        },
      };
    },
    //添加规则,选择的时间必须大于当前时间
    rules: [
      {
        validator: (_, value) => {
          if (value && dayjs(value).isBefore(dayjs())) {
            return Promise.reject('发布时间必须大于当前时间');
          }
          return Promise.resolve();
        },
      },
    ],
    ifShow: ({ values }) => {
      return values.status == 2;
    },
  },
  {
    field: 'is_download',
    label: '可否下载',
    component: 'RadioGroup',
    defaultValue: 0,
    required: true,
    colProps: { span: 12 },
    componentProps: {
      options: [
        {
          label: '允许',
          value: 1,
        },
        {
          label: '禁止',
          value: 0,
        },
      ],
    },
  },
  {
    field: 'info.intro',
    label: '简介',
    component: 'InputTextArea',
    componentProps: {
      autoSize: { minRows: 4, maxRows: 7 },
    },
  },
];
