import { FormSchema } from '@/components/Form';
import { reactive } from 'vue';
import { listUser } from '@/api/user/user';
import { debounce } from 'lodash-es';
import { uploadImgApi } from '@/api/sys/upload';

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
    field: 'nickname',
    label: '名称',
    component: 'Input',
    required: true,
  },
  {
    field: 'avatar',
    label: '头像',
    required: true,
    component: 'CropperAvatar',
    componentProps: {
      uploadApi: uploadImgApi,
      width: 100,
      showBtn: false,
      uploadParams: {
        storage_mode: 2,
      },
    },
  },
  {
    field: 'intro',
    label: '简介',
    component: 'InputTextArea',
    required: true,
    componentProps: {
      autoSize: {
        minRows: 3,
        maxRows: 6,
      },
      maxlength: 100,
      showCount: true,
    },
  },
];
