import { BasicColumn } from '/@/components/Table';
import { FormSchema } from '@/components/Form';
import { h } from 'vue';
import { Badge, Switch, Tag } from 'ant-design-vue';
import { uploadApi, uploadImgApi } from '@/api/sys/upload';
import { useMessage } from '@/hooks/web/useMessage';
import { changeStatus, role, typeList } from '@/api/audio/novel';
import { usePermission } from '@/hooks/web/usePermission';

const { hasPermission } = usePermission();
export const search: FormSchema[] = [
  {
    field: 'articleid',
    label: 'ID',
    component: 'InputNumber',
  },
  {
    field: 'articlename',
    label: '推广标题',
    component: 'Input',
  },
  {
    field: 'bookname',
    label: '原书名',
    component: 'Input',
  },
  {
    field: 'fullflag',
    label: '状态',
    component: 'Select',
    componentProps: {
      options: [
        {
          label: '完结',
          value: 2,
        },
        {
          label: '连载',
          value: 1,
        },
      ],
    },
  },
];
export const columns: BasicColumn[] = [
  {
    title: 'ID',
    dataIndex: 'articleid',
    width: '80px',
    defaultHidden: true,
  },
  {
    title: '推广标题',
    dataIndex: 'articlename',
    ellipsis: false,
  },
  {
    title: '原书名',
    dataIndex: ['name', 'bookname'],
    ellipsis: false,
  },
  {
    title: '封面图',
    dataIndex: 'cover',
  },
  {
    title: '敏感度',
    dataIndex: 'senselevel',
    width: '80px',
    customRender: ({ value }) => {
      const color = value === 1 ? 'green' : value === 2 ? 'pink' : 'red';
      const texts = value === 1 ? '清水' : value === 2 ? '擦边' : '严重';
      return h(Tag, { color: color }, () => texts);
    },
    auth: ['audio:novel:field'],
  },
  {
    title: '状态',
    dataIndex: 'fullflag',
    width: '80px',
    defaultHidden: true,
    customRender: ({ value }) => {
      const enable = value === 2;
      const color = enable ? 'green' : 'pink';
      const texts = enable ? '完结' : '连载';
      return h(Tag, { color: color }, () => texts);
    },
  },
  {
    title: '分类',
    dataIndex: ['sort', 'name'],
    width: 100,
  },
  {
    title: '标签',
    dataIndex: 'tags',
  },
  {
    title: '章节类型',
    dataIndex: 'type',
  },
  {
    title: '上架状态',
    dataIndex: ['audio', 'is_sale'],
    fixed: 'right',
    auth: ['audio:novel:field'],
    customRender: ({ record }) => {
      if (!Reflect.has(record, 'pendingStatus')) {
        record.pendingStatus = false;
      }
      return h(Switch, {
        checked: record.audio.is_sale,
        checkedChildren: '上架',
        unCheckedChildren: '下架',
        checkedValue: 1,
        unCheckedValue: 0,
        loading: record.pendingStatus,
        onChange(checked: number) {
          record.pendingStatus = true;
          const { createMessage } = useMessage();
          changeStatus(record.articleid, checked)
            .then(() => {
              record.audio.is_sale = checked;
              createMessage.success(`已成功修改书单状态`);
            })
            .catch(() => {
              createMessage.error('修改书单状态失败');
            })
            .finally(() => {
              record.pendingStatus = false;
            });
        },
      });
    },
  },
  {
    title: '专辑类型',
    dataIndex: ['audio', 'publish_status'],
    width: 100,
    customRender: ({ value }) => {
      const color = value === 1 ? 'cyan' : value === 2 ? 'pink' : 'purple';
      const texts = value === 1 ? '免费专辑' : value === 2 ? '付费专辑' : '会员专辑';
      return h(Badge, { color: color, text: texts });
    },
  },
  {
    title: '独家类型',
    dataIndex: ['audio', 'album_type'],
    width: 100,
    customRender: ({ value }) => {
      const color = value === 1 ? 'geekblue' : 'magenta';
      const texts = value === 1 ? '独家' : '非独家';
      return h(Badge, { color: color, text: texts });
    },
  },
  {
    title: '有声类型',
    dataIndex: ['audio', 'album_variety'],
    width: 100,
    customRender: ({ value }) => {
      const color = value === 1 ? 'gold' : 'lime';
      const texts = value === 1 ? '短播剧' : '广播剧';
      return h(Badge, { color: color, text: texts });
    },
  },
  {
    title: '版权类型',
    dataIndex: ['audio', 'copyright_type'],
    defaultHidden: false,
    width: 100,
    customRender: ({ value }) => {
      const color = value === 1 ? 'yellow' : 'blue';
      const texts = value === 1 ? '自制' : '第三方';
      return h(Badge, { color: color, text: texts });
    },
    auth: ['audio:novel:field'],
  },
  {
    title: '按钮组',
    dataIndex: 'button',
    width: 180,
    fixed: 'right',
  },
];

export const Schemas: FormSchema[] = [
  {
    field: 'created_name',
    label: '原创作者',
    component: 'Input',
    componentProps: {
      disabled: true,
    },
  },
  {
    field: 'created_by',
    label: '创作者',
    component: 'ApiSelect',
    required: true,
    componentProps: {
      api: role,
      params: { select: 'id as value,nickname as label' },
      resultField: 'items',
    },
  },
];

export const chapterColumns: BasicColumn[] = [
  {
    title: 'ID',
    dataIndex: 'chapterid',
  },
  {
    title: '章节名',
    dataIndex: 'name',
  },
  {
    title: '收费章节',
    dataIndex: 'ispay',
    customRender: ({ value }) => {
      const color = value === 1 ? 'gold' : 'lime';
      const texts = value === 1 ? '收费' : '免费';
      return h(Badge, { color: color, text: texts });
    },
  },
  {
    title: '审核状态',
    dataIndex: 'display',
    customRender: ({ value }) => {
      const enable = value === 1;
      const color = enable ? 'green' : 'pink';
      const texts = enable ? '正常' : '隐藏';
      return h(Tag, { color: color }, () => texts);
    },
  },
  {
    title: '排序',
    dataIndex: 'chapterorder',
  },
];

export const chapterSchemas: FormSchema[] = [
  {
    field: 'articleid',
    label: '书单ID',
    component: 'InputNumber',
    required: true,
    show: false,
  },
  {
    field: 'name',
    label: '章节名',
    required: true,
    component: 'Input',
  },
  {
    field: 'ispay',
    label: '收费章节',
    required: true,
    component: 'RadioGroup',
    defaultValue: 1,
    componentProps: {
      options: [
        {
          label: '免费',
          value: 0,
        },
        {
          label: '收费',
          value: 1,
        },
      ],
    },
  },
  {
    field: 'display',
    label: '审核状态',
    component: 'RadioGroup',
    defaultValue: 1,
    required: true,
    componentProps: {
      options: [
        {
          label: '待审核',
          value: -1,
        },
        {
          label: '待发布',
          value: 0,
        },
        {
          label: '正常',
          value: 1,
        },
        {
          label: '已屏蔽',
          value: -2,
        },
        {
          label: '审核失败',
          value: -9,
        },
      ],
    },
  },
  {
    field: 'price',
    label: '章节价格',
    component: 'InputNumber',
    defaultValue: 3,
    required: true,
    ifShow: ({ values }) => {
      return values.ispay === 1;
    },
  },
  {
    field: 'audio_url',
    label: '音频文件',
    component: 'Upload',
    required: true,
    slot: 'audio_url',
    // componentProps: ({ formModel }) => {
    //   return {
    //     api: uploadApi,
    //     maxSize: 500,
    //     maxNumber: 1,
    //     multiple: false,
    //     accept: ['audio/*'],
    //     direct: true,
    //     onUpload: (e) => {
    //       const data = e[0];
    //       chapterDuration({ file: data.file }).then((e) => {
    //         formModel.duration = e.data.data.seconds;
    //       });
    //     },
    //   };
    // },
  },
  {
    field: 'duration',
    label: '音频时长',
    component: 'InputNumber',
    defaultValue: 0,
    componentProps: {
      disabled: true,
      addonAfter: '秒',
    },
  },
  {
    field: 'lrc_url',
    label: '字幕文件',
    component: 'Upload',
    defaultValue: '',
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
    field: 'chapterorder',
    label: '排序',
    component: 'Input',
    defaultValue: 1,
  },
];

export const protionSchemas: FormSchema[] = [
  {
    field: 'articleid',
    label: 'Id',
    component: 'InputNumber',
    required: true,
    show: false,
  },
  {
    field: 'promotion_type',
    label: '类型',
    component: 'RadioGroup',
    defaultValue: 1,
    required: true,
    componentProps: {
      options: [
        {
          label: '分成',
          value: 1,
        },
        {
          label: '保底分成',
          value: 2,
        },
        {
          label: '买断',
          value: 3,
        },
      ],
    },
  },
  {
    field: 'guarantee_fee',
    label: '保底费用',
    component: 'InputNumber',
    defaultValue: 0,
    required: true,
    ifShow: ({ values }) => {
      return values.promotion_type === 2;
    },
    componentProps: {
      precision: 2,
      addonAfter: '元',
    },
  },
  {
    field: 'guarantee_ratio',
    label: '分成比例',
    component: 'InputNumber',
    required: true,
    defaultValue: 0,
    ifShow: ({ values }) => {
      return values.promotion_type === 2;
    },
    componentProps: {
      addonAfter: '%',
      max: 100,
    },
  },
  {
    field: 'promotion_ratio',
    label: '分成比例',
    component: 'InputNumber',
    required: true,
    defaultValue: 0,
    ifShow: ({ values }) => {
      return values.promotion_type === 1;
    },
    componentProps: {
      addonAfter: '%',
      max: 100,
    },
  },
  {
    field: 'buyout_fee',
    label: '买断费用',
    component: 'InputNumber',
    defaultValue: 0,
    required: true,
    ifShow: ({ values }) => {
      return values.promotion_type === 3;
    },
    componentProps: {
      addonAfter: '元',
      precision: 2,
    },
  },
];

export const NovelSchemas: FormSchema[] = [
  {
    field: 'divider-linked',
    component: 'Divider',
    label: '基础信息',
    colProps: {
      span: 24,
    },
  },
  {
    field: 'booktype',
    label: '类型',
    component: 'Input',
    defaultValue: 3,
    show: false,
  },
  {
    field: 'cover',
    label: '封面',
    component: 'ImageUpload',
    required: true,
    colProps: {
      span: 24,
    },
    componentProps: {
      api: uploadImgApi,
      name: 'image',
      maxSize: 5,
      maxNumber: 1,
      multiple: false,
      accept: ['image/*'],
    },
  },
  {
    field: 'articlename',
    label: '书名',
    component: 'Input',
    required: true,
  },
  {
    field: 'bookname',
    label: '原书名',
    component: 'Input',
  },
  {
    field: 'fullflag',
    label: '状态',
    component: 'RadioGroup',
    required: true,
    defaultValue: 2,
    componentProps: {
      options: [
        {
          label: '连载',
          value: 1,
        },
        {
          label: '完结',
          value: 2,
        },
      ],
    },
  },
  {
    field: 'sortid',
    label: '分类',
    required: true,
    component: 'ApiSelect',
    colProps: {
      span: 10,
    },
    componentProps: {
      api: typeList,
      params: { pid: 19 },
      dataField: 'data',
      labelField: 'name',
      valueField: 'typeid',
    },
  },
  {
    field: 'is_single_chapter',
    label: '章节类型',
    component: 'RadioGroup',
    defaultValue: 0,
    required: true,
    componentProps: {
      options: [
        {
          label: '单章节',
          value: 1,
        },
        {
          label: '多章节',
          value: 0,
        },
      ],
    },
  },
  {
    field: 'free_duration',
    label: '免费时长',
    component: 'InputNumber',
    defaultValue: 10,
    required: true,
    colProps: {
      span: 6,
    },
    componentProps: {
      addonAfter: '秒',
    },
    ifShow: ({ values }) => {
      return values.is_single_chapter === 1;
    },
  },
  {
    field: 'free_chapter_num',
    label: '免费章节',
    component: 'InputNumber',
    defaultValue: 1,
    required: true,
    componentProps: {
      addonAfter: '章',
    },
    colProps: {
      span: 6,
    },
    ifShow: ({ values }) => {
      return values.is_single_chapter === 0;
    },
  },
  {
    field: 'is_sale',
    label: '销售状态',
    component: 'RadioGroup',
    defaultValue: 1,
    required: true,
    componentProps: {
      options: [
        {
          label: '上架',
          value: 1,
        },
        {
          label: '下架',
          value: 0,
        },
        {
          label: '暂停销售',
          value: 2,
        },
      ],
    },
    ifShow: () => {
      return hasPermission(['audio:novel:field']);
    },
  },
  {
    field: 'publish_status',
    label: '专辑类型',
    component: 'RadioGroup',
    defaultValue: 1,
    required: true,
    componentProps: {
      options: [
        {
          label: '免费专辑',
          value: 1,
        },
        {
          label: '会员专辑',
          value: 3,
        },
        {
          label: '付费专辑',
          value: 2,
        },
      ],
    },
    ifShow: () => {
      return hasPermission(['audio:novel:field']);
    },
  },
  {
    field: 'album_type',
    label: '独家类型',
    component: 'RadioGroup',
    defaultValue: 1,
    required: true,
    componentProps: {
      options: [
        {
          label: '非独家',
          value: 0,
        },
        {
          label: '独家',
          value: 1,
        },
      ],
    },
  },
  {
    field: 'album_variety',
    label: '有声类型',
    component: 'RadioGroup',
    defaultValue: 1,
    required: true,
    componentProps: {
      options: [
        {
          label: '短播剧',
          value: 1,
        },
        {
          label: '广播剧',
          value: 2,
        },
      ],
    },
  },
  {
    field: 'theater_type',
    label: '剧场类型',
    component: 'RadioGroup',
    defaultValue: 1,
    required: true,
    componentProps: {
      options: [
        {
          label: '无剧场',
          value: 1,
        },
        {
          label: '悬疑剧场',
          value: 2,
        },
        {
          label: '甜宠剧场',
          value: 3,
        },
      ],
    },
  },
  {
    field: 'copyright_type',
    label: '版权来源',
    component: 'RadioGroup',
    defaultValue: 1,
    required: true,
    componentProps: {
      options: [
        {
          label: '自制',
          value: 1,
        },
        {
          label: '第三方',
          value: 2,
        },
      ],
    },
    ifShow: () => {
      return hasPermission(['audio:novel:field']);
    },
  },
  {
    field: 'senselevel',
    label: '敏感度',
    component: 'RadioGroup',
    defaultValue: 1,
    required: true,
    componentProps: {
      options: [
        {
          label: '清水',
          value: 1,
        },
        {
          label: '擦边',
          value: 2,
        },
        {
          label: '严重',
          value: 3,
        },
      ],
    },
    ifShow: () => {
      return hasPermission(['audio:novel:field']);
    },
  },
  {
    field: 'bookegold',
    label: '售价',
    component: 'InputNumber',
    defaultValue: 0,
    required: true,
    componentProps: {
      addonAfter: 'FM点',
    },
    colProps: {
      span: 6,
    },
  },
  {
    field: 'tags',
    component: 'InputTextArea',
    label: '标签',
    colProps: {
      span: 20,
    },
  },
  {
    field: 'intro',
    label: '简介',
    component: 'InputTextArea',
    colProps: {
      span: 20,
    },
    componentProps: {
      rows: 5,
    },
  },
  {
    field: 'divider-linked',
    component: 'Divider',
    label: '关联创作者信息',
    colProps: {
      span: 24,
    },
  },
];
