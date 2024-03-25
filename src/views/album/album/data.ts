import { BasicColumn, FormSchema } from '@/components/Table';
import { h } from 'vue';
import { Switch, Tag } from 'ant-design-vue';
import { useMessage } from '@/hooks/web/useMessage';
import { changeStatus } from '@/api/album/album';
import { uploadImgApi } from '@/api/sys/upload';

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
      autoSize: true,
    },
  },
  {
    field: 'info.status',
    label: '剧集状态',
    component: 'RadioGroup',
    defaultValue: 1,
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
    componentProps: {
      options: [
        { label: '原创', value: 1 },
        { label: '转载', value: 2 },
      ],
    },
  },
];
