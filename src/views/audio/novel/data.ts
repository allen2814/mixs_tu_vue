import { BasicColumn, FormSchema } from '/@/components/Table';
import { h } from 'vue';
import { Badge, Switch, Tag } from 'ant-design-vue';
import { uploadImgApi } from '@/api/sys/upload';

export const columns: BasicColumn[] = [
  {
    title: 'ID',
    dataIndex: 'articleid',
    width: '80px',
  },
  {
    title: '书名',
    dataIndex: 'articlename',
  },
  {
    title: '封面图',
    dataIndex: 'cover',
  },
  {
    title: '创作者',
    dataIndex: ['author', 'nickname'],
  },
  {
    title: '状态',
    dataIndex: 'fullflag',
    width: '80px',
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
    title: '章节类型',
    dataIndex: 'type',
  },
  {
    title: '上架状态',
    dataIndex: ['audio', 'is_sale'],
    fixed: 'right',
    customRender: ({ value }) => {
      return h(Switch, {
        checked: value,
        checkedChildren: '上架',
        unCheckedChildren: '下架',
        checkedValue: 1,
        unCheckedValue: 0,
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
      const texts = value === 1 ? '非独家' : '独家';
      return h(Badge, { color: color, text: texts });
    },
  },
  {
    title: '有声类型',
    dataIndex: ['audio', 'album_variety'],
    width: 100,
    customRender: ({ value }) => {
      const color = value === 1 ? 'gold' : 'lime';
      const texts = value === 1 ? '有声书' : '广播剧';
      return h(Badge, { color: color, text: texts });
    },
  },
  {
    title: '代金券购买',
    dataIndex: ['audio', 'is_esilver_buy'],
    width: 100,
    customRender: ({ value }) => {
      const color = value === 1 ? 'yellow' : 'blue';
      const texts = value === 1 ? '支持' : '不支持';
      return h(Badge, { color: color, text: texts });
    },
  },
];

export const Schemas: FormSchema[] = [
  {
    field: 'booktype',
    label: '类型',
    component: 'Input',
    defaultValue: 3,
    show: false,
  },
  {
    field: 'articlename',
    label: '书名',
    component: 'Input',
    required: true,
  },
  {
    field: 'cover',
    label: '封面',
    component: 'Upload',
    componentProps: {
      api: uploadImgApi,
      name: 'image',
    },
  },
];
