import { copyrightAlbumSource } from '@/api/copyright/album';
import { BasicColumn, FormSchema } from '@/components/Table';
import dayjs from 'dayjs';
import { debounce } from 'lodash-es';
import { h, reactive } from 'vue';

export const columns: BasicColumn[] = [
  {
    title: '剧集ID',
    dataIndex: 'type_id',
  },
  {
    title: '剧集名称',
    dataIndex: 'name',
  },
  {
    title: '签约方式',
    dataIndex: 'sign_type',
  },
  {
    title: '来源',
    dataIndex: 'copyright_source',
  },
  {
    title: '剩余时间',
    dataIndex: 'days',
  },
  {
    title: '起止时间',
    dataIndex: 'start_date',
    customRender: ({ record }) => {
      const { start_time, end_time } = record;
      if (!start_time || !end_time) return h('div', {}, '');
      const start = dayjs(start_time).format('YYYY-MM-DD');
      const end = dayjs(end_time).format('YYYY-MM-DD');
      return h('div', {}, `${start} ~ ${end}`);
    },
  },
];

export const searchSchemas: FormSchema[] = [
  {
    field: 'name',
    label: '剧集名',
    component: 'Input',
  },
  {
    field: 'copyright_source',
    label: '版权来源',
    component: 'ApiSelect',
    componentProps: () => {
      const searchAdver = reactive({
        keyword: undefined,
        field: 'copyright_source',
      });
      return {
        api: copyrightAlbumSource,
        afterFetch: (data) => {
          if (!data || !Array.isArray(data)) return [];
          const newData = data.map((item) => ({ value: item, label: item }));
          return newData;
        },
        placeholder: '请输入版权来源',
        mode: 'SECRET_COMBOBOX_MODE_DO_NOT_USE',
        immediate: false,
        showSearch: true,
        params: searchAdver,
        defaultActiveFirstOption: false,
        filterOption: false,
        onSearch: debounce((e) => {
          searchAdver.keyword = e;
        }, 500),
      };
    },
  },
];
